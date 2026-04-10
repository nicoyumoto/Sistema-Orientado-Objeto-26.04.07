// Singleton (Configuração)
class AppConfig {
  constructor() {
    if (AppConfig.instance) return AppConfig.instance;

    this.appName = "Sistema Notificações";
    this.retryAttempts = 3;

    AppConfig.instance = this;
  }
}

const config = new AppConfig();

// Interface base
class Notification {
  send(msg, recipient) {
    throw new Error("Implementar método");
  }
}

// Implementações padrão
class EmailNotification extends Notification {
  send(msg, recipient) {
    console.log(`Email para ${recipient}: ${msg}`);
  }
}

class PushNotification extends Notification {
  send(msg, recipient) {
    console.log(`Push para ${recipient}: ${msg}`);
  }
}

// API externa (incompatível)
class ExternalSMSAPI {
  sendSMS(phone, text) {
    console.log(`[API EXTERNA] SMS para ${phone}: ${text}`);
  }
}

// Adapter
class SMSAdapter extends Notification {
  constructor() {
    super();
    this.externalAPI = new ExternalSMSAPI();
  }

  send(msg, recipient) {
    this.externalAPI.sendSMS(recipient, msg);
  }
}

// Proxy (controle + log)
class NotificationProxy extends Notification {
  constructor(notification) {
    super();
    this.notification = notification;
    this.config = new AppConfig();
  }

  send(msg, recipient) {
    if (!recipient) {
      console.log("Destinatário inválido");
      return;
    }

    let attempts = 0;

    while (attempts < this.config.retryAttempts) {
      try {
        console.log(`Tentativa ${attempts + 1}`);
        this.notification.send(msg, recipient);
        console.log("Enviado com sucesso");
        return;
      } catch (error) {
        attempts++;
        console.log("Erro ao enviar, tentando novamente...");
      }
    }

    console.log("Falha no envio após tentativas");
  }
}

// Factory
class NotificationFactory {
  static create(type) {
    let notification;

    switch (type) {
      case "email":
        notification = new EmailNotification();
        break;
      case "sms":
        notification = new SMSAdapter(); 
        break;
      case "push":
        notification = new PushNotification();
        break;
      default:
        throw new Error("Tipo inválido");
    }

    // aplica Proxy em tudo
    return new NotificationProxy(notification);
  }
}



const serviceSend = (type, msg, recipient) => {
  const notification = NotificationFactory.create(type);
  notification.send(msg, recipient);
};



console.log(config.appName);

serviceSend("email", "Olá! Somos a Empresa X.", "nick_yumoto@hotmail.com");
serviceSend("sms", "Olá! Somos a Empresa X.", "(12)3345-6789");
serviceSend("push", "Você tem uma notificação!", "nicky");

