# Testroom

[Documentação do projeto](doc/Doc_3_Documentacao_do_Software.docx.pdf)

link do vídeo de demonstração do projeto: https://www.youtube.com/watch?v=-5kCzSNG6PU

## Sobre

O **Testroom** é um projeto desenvolvido para professores com a necessidade de gerenciar suas questões e provas. Por meio de um design acessível e intuitivo à pessoas não versadas em interfaces mais complexas, o Testroom busca facilitar o trabalho e diminuir o esforço necessário por educadores na criação de atividades e de questões no contexto escolar.

### Problema que resolve 

- **Exigência de esforço manual de professores** na criação de versões distintas de uma mesma prova

### Diferenciais

- **Editor de texto embutido** na área de exportação de pdf
- **Acessibilidade para pessoas com deficiência visual** por meio de ferramenta de contraste e tamanho de fonte
- **Interface moderna e intuitiva** com tema claro/escuro



##  Tecnologias

### Frontend

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| [Angular](https://angular.io/) | 15+ | Framework principal |
| [Ionic Framework](https://ionicframework.com/) | 7+ | UI Framework |
| TypeScript | 4.8+ | Linguagem |
| [openhtmltopdf](https://github.com/danfickle/openhtmltopdf/)| - | Biblioteca para renderizar páginas HTML como PDF |


### Backend

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| [Java(SpringBoot)](https://spring.io/projects/spring-boot) | | Framework |
| [Node.js](https://nodejs.org/) | 16+ | Runtime |
| [MySQL](https://www.mysql.com/) | 8+ | Banco de dados |
| [PostgreSQL (Neon)](https://neon.com) | - | Plataforma de Backend |
| [Render](https://render.com) | - | Hospedagem |


### DevOps & Ferramentas

- **Controle de Versão**: Git
- **Gerenciador de Pacotes**: npm

---

## Arquitetura

```
Testroom
├── Backend
│   └── src
│       ├── main
│       │   ├── java
│       │   │   └── com
│       │   │       └── cefet
│       │   │           └── backend
│       │   │               ├── config
│       │   │               ├── controller
│       │   │               ├── dto
│       │   │               ├── entity
│       │   │               ├── exception
│       │   │               ├── repository
│       │   │               ├── service
│       │   │               └── util
│       │   └── resources
│       └── test
│           └── java
│               └── com
│                   └── cefet
│                       └── backend
└── Frontend
    └── src
        ├── app
        │   ├── components
        │   ├── model
        │   ├── pages
        │   │   ├── acessibilidade
        │   │   ├── atividades
        │   │   ├── cadastro
        │   │   ├── categoria
        │   │   ├── categoria-form
        │   │   ├── editor-word
        │   │   ├── gerar-atividade
        │   │   ├── login
        │   │   ├── menu
        │   │   ├── perfil
        │   │   ├── questao
        │   │   ├── questao-form
        │   │   └── visualizar-atividade
        │   ├── services
        │   └── utils
        ├── assets
        │   └── icon
        ├── environments
        └── theme
```
##  Autores

- **Arthur Oliveira Ribeiro** - *Desenvolvimento* - [@arthurx4k](https://github.com/arthurx4k)
- **Felipe Jéstison Pereira do Nascimento** - *Desenvolvimento* - [@felipenascimentopa](https://github.com/felipenascimentopa)

---

##  Agradecimentos

- [Ionic Framework](https://ionicframework.com/) - UI Framework
- Comunidade Angular/Ionic
- Desenvolvedores do openhtmltopdf

---
