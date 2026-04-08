// Padrão Singleton
class AppConfig {
    constructor() {
      if (AppConfig.instance) return AppConfig.instance;
  
      this.appName = "Sistema Notificações";
      this.retryAttempts = 3;
  
      AppConfig.instance = this;
    }
  }
  
  const config = new AppConfig();


  class Notification {
    send(msg, recipient) {
      throw new Error("Implementar método");
    }
  }
  

  class EmailNotification extends Notification {
    send(msg, recipient) {
      console.log(`Email para ${recipient}: ${msg}`);
    }
  }
  
  class SMSNotification extends Notification {
    send(msg, recipient) {
      console.log(`SMS para ${recipient}: ${msg}`);
    }
  }
  
  class PushNotification extends Notification {
    send(msg, recipient) {
      console.log(`Push para ${recipient}: ${msg}`);
    }
  }
  
  // Padrão Factory
  class NotificationFactory {
    static create(type) {
      switch (type) {
        case "email": return new EmailNotification();
        case "sms": return new SMSNotification();
        case "push": return new PushNotification();
        default: throw new Error("Tipo inválido");
      }
    }
  }
  
 


  const serviceSend = (type, msg, recipient) => {
    const notification = NotificationFactory.create(type);
    notification.send(msg, recipient);
  };
  
  console.log(config.appName);
  
  serviceSend("email", "Olá! Somos a Empresa X.", "nick_yumoto@hotmail.com");
  serviceSend("sms", "Olá! Somos a Empresa X.", "(12)3345-6789");