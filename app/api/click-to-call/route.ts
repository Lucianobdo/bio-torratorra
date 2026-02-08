import { NextResponse } from 'next/server';
const Ami = require('asterisk-manager');

const AMI_PORT = 5038;
const AMI_HOST = '172.17.0.1'; // IP do Host visto de dentro do Docker
const AMI_USER = 'torra-web';
const AMI_PASS = 'senha_segura_123';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone } = body;

    if (!name || !phone) return NextResponse.json({ error: 'Dados incompletos' }, { status: 400 });

    const cleanPhone = phone.replace(/\D/g, "");
    
    const ami = new Ami(AMI_PORT, AMI_HOST, AMI_USER, AMI_PASS, true);

    return new Promise((resolve) => {
      ami.keepConnected();
      
      ami.on('connect', () => {
        console.log('🔌 AMI Conectado! Iniciando chamada para:', cleanPhone);
        ami.action({
          'action': 'Originate',
          'channel': 'Local/s@torra-anuncio-vendedor/n',
          // IMPORTANTE: Contexto 'interno' (onde estão suas regras de saída DDD/Celular)
          'context': 'interno',
          'exten': cleanPhone,
          'priority': 1,
          'callerid': `Site Bio <${cleanPhone}>`,
          'async': true,
          // IMPORTANTE: __ (duplo underline) para a variável passar pro GoSub da Fila
          'variable': `__NOME_CLIENTE=${name}`
        }, (err: any, res: any) => {
          ami.disconnect();
          if (err) {
             console.error('❌ Erro Originate:', err);
             resolve(NextResponse.json({ error: 'Falha na discagem' }, { status: 500 }));
          } else {
             console.log('✅ Chamada enviada para fila!');
             resolve(NextResponse.json({ success: true }));
          }
        });
      });

      ami.on('error', (err: any) => {
        console.error('❌ Erro AMI:', err);
        ami.disconnect();
        resolve(NextResponse.json({ error: 'Erro de conexão PABX' }, { status: 500 }));
      });
      
      setTimeout(() => {
          ami.disconnect(); 
          resolve(NextResponse.json({ error: 'Timeout PABX' }, { status: 504 }));
      }, 5000);
    });

  } catch (error) {
    return NextResponse.json({ error: 'Erro Interno' }, { status: 500 });
  }
}
