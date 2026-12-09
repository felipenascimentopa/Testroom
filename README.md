# Testroom

## Sobre

O **Testroom** é um aplicativo desenvolvido para professores com a necessidade de gerenciar suas questões e provas. Por meio de um design acessível e intuitivo à pessoas não versadas em interfaces mais complexas, o aplicativo busca facilitar o trabalho e diminuir o esforço necessário por educadores na criação de atividades e de questões no contexto escolar.

### Problema que resolve 

- **Exigência de esforço manual de professores** na criação de versões distintas de uma mesma prova

### Diferenciais

- **Editor de texto embutido** na área de exportação de pdf
- **Acessibilidade para pessoas com deficiência visual** por meio de ferramenta de contraste e tamanho de fonte
- **Interface moderna e intuitiva** com tema claro/escuro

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
