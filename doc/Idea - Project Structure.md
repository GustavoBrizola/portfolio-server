# Portfolio - Server

The Portfolio's backend application

## Microkernel/Plugin Architecture

### Core


### Plugins

### Source folder Table
| FOLDER | SUBFOLDERS | DESCRIPTION |
| ------ | ---------- | ----------- |
| app/                   | | The Application pivot
|    | config/             | Configs different applications aspects
|    | App.ts              | App system pivot
| core/                  | | The application core folder
|    | apis/               | Set logic and recieves requests
|    | registry/           | Sets plugins public then calls the correct one for the case
|    | routes/             | Sets public URL path for plugins determined by registry
|    | modules/            | Internal CORE components as constant plugins (E.G. AuthZ, AuthN)
| plugins/              |  | Isolated system features from the core
|    | adapters/           | For legacy plugins who needs
|    | libs/               | Custom libraries used by the plugins
|    | redis/              | Configs in-memory database
|    | services/           | Where service-based plugins are, providing specific bussiness logic.
| shared/               |  | Any useful component, like algorithms, tools

## Plugin Example nº1
payments/
    Payment.ts
    adapters/
        PaypalAdapter/
        CreditCardAdapter/
    service/
        Paypal
        Wise
        Nomad
        CreditCard
        GiftCard
        etc...

## Plugin Example nº2
mailings/
    Mailing.ts
    adapters/
        Gmail/
        Outlook/
        OtherEmailService/
    service/
        Send
        Recieve
        Reply
        Notify
        etc...



Path of plugins
> /plugins/'plugin'/'service'/GET/'information':

the service determines business logic
the plugin couples all related-necessities in one place

CORE enables plugins public access,
plugins enables services piblic access
