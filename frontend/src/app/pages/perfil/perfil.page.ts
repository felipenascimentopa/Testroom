import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons,
  IonIcon, IonLabel, IonItem, IonAvatar, IonInput, IonModal,
  IonText, IonSpinner, IonNote
} from '@ionic/angular/standalone';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/autenticacao.service';
import { ProfessorService } from '../../services/professor.service';
import { AlertController, ToastController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  arrowBack, copyOutline, personOutline, mailOutline, idCardOutline,
  checkmarkCircle, checkmarkCircleOutline, createOutline, closeOutline,
  cameraOutline, schoolOutline, documentTextOutline, informationCircleOutline
} from 'ionicons/icons';
import { ImagePickerComponent } from '../../components/image-picker.component';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ImagePickerComponent,
    IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons,
    IonIcon, IonLabel, IonItem, IonAvatar, IonInput, IonModal,
    IonText, IonSpinner, IonNote
  ]
})
export class PerfilPage implements OnInit {
  professor: any = { nome: '', email: '', id: null, foto: '' };
  editando = false;
  nomeEdit = '';
  fotoTemporaria = '';
  carregando = false;
  outroProfessorId: number | null = null;
  modoProprio = true;

  private carregamentoAtual = 0;

  constructor(
    private authService: AuthService,
    private professorService: ProfessorService,
    private router: Router,
    private toastController: ToastController,
    private alertController: AlertController,
    private route: ActivatedRoute,

  ) {
    addIcons({
      arrowBack, copyOutline, personOutline, mailOutline, idCardOutline,
      checkmarkCircle, createOutline, closeOutline, cameraOutline, checkmarkCircleOutline,
      schoolOutline, documentTextOutline, informationCircleOutline
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const idParam = params['id'] ? +params['id'] : null;
      const meuId = this.authService.getProfessorId();
      this.outroProfessorId = idParam;
      this.modoProprio = !idParam || idParam === meuId;

      if (this.modoProprio) this.carregarPerfil();
      else this.carregarOutroPerfil(idParam!);
    });
  }

  carregarPerfil() {
    const token = ++this.carregamentoAtual;
    this.carregando = false;

    const usuario = this.authService.getUsuario();
    this.professor = usuario
      ? {
          nome: usuario.professorNome || 'Professor',
          email: usuario.email,
          id: usuario.professorId,
          foto: usuario.foto || ''
        }
      : { nome: '', email: '', id: null, foto: '' };
    this.nomeEdit = this.professor.nome;

    this.professorService.obterPerfil().subscribe({
      next: (data) => {
        if (token !== this.carregamentoAtual) return; 
        this.professor = data;
        this.nomeEdit = data.nome;
        const usuarioAtual = this.authService.getUsuario();
        if (usuarioAtual) {
          usuarioAtual.professorNome = data.nome;
          usuarioAtual.foto = data.foto;
          this.authService.salvarUsuario(usuarioAtual);
        }
      },
      error: (err) => {
        console.warn('Erro ao buscar perfil do backend, usando dados locais', err);
      }
    });
  }

  carregarOutroPerfil(id: number) {
    const token = ++this.carregamentoAtual;
    this.carregando = true;
    this.professor = { nome: '', email: '', id: null, foto: '' };

    this.professorService.buscarPorId(id).subscribe({
      next: (data) => {
        if (token !== this.carregamentoAtual) return;
        this.professor = data;
        this.carregando = false;
      },
      error: async () => {
        if (token !== this.carregamentoAtual) return;
        this.carregando = false;
        const t = await this.toastController.create({
          message: 'Professor não encontrado.', duration: 2000, color: 'danger'
        });
        await t.present();
        this.router.navigate(['/categorias']);
      }
    });
  }

  async salvarNome() {
    if (!this.nomeEdit.trim()) {
      const toast = await this.toastController.create({
        message: 'Nome não pode ficar vazio',
        duration: 2000,
        color: 'danger'
      });
      await toast.present();
      return;
    }
    this.carregando = true;
    this.professorService.atualizarNome(this.professor.id, this.nomeEdit).subscribe({
      next: async (res) => {
        this.professor.nome = res.nome;
        const usuario = this.authService.getUsuario();
        if (usuario) {
          usuario.professorNome = res.nome;
          this.authService.salvarUsuario(usuario);
        }
        this.editando = false;
        this.carregando = false;
        const toast = await this.toastController.create({
          message: 'Nome atualizado!',
          duration: 1500,
          color: 'success'
        });
        await toast.present();
      },
      error: async (err) => {
        this.carregando = false;
        const toast = await this.toastController.create({
          message: 'Erro ao atualizar nome',
          duration: 2000,
          color: 'danger'
        });
        await toast.present();
      }
    });
  }

  async escolherFoto() {
    const alert = await this.alertController.create({
      header: 'Escolher foto',
      inputs: [
        {
          name: 'url',
          type: 'text',
          placeholder: 'URL da imagem (ex: https://...)'
        }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Definir',
          handler: (data) => {
            if (data.url && data.url.trim()) {
              this.definirFoto(data.url.trim());
            } else {
              return false;
            }
            return true;
          }
        }
      ]
    });
    await alert.present();
  }

  async definirFoto(url: string) {
    this.carregando = true;
    this.professorService.atualizarFoto(this.professor.id, url).subscribe({
      next: async (res) => {
        this.professor.foto = res.foto;
        const usuario = this.authService.getUsuario();
        if (usuario) {
          usuario.foto = res.foto;
          this.authService.salvarUsuario(usuario);
        }
        this.carregando = false;
        const toast = await this.toastController.create({
          message: 'Foto atualizada!',
          duration: 1500,
          color: 'success'
        });
        await toast.present();
      },
      error: async (err) => {
        this.carregando = false;
        const toast = await this.toastController.create({
          message: 'Erro ao atualizar foto',
          duration: 2000,
          color: 'danger'
        });
        await toast.present();
      }
    });
  }

  voltar() {
    if (!this.modoProprio) this.router.navigate(['/categorias']);
    else this.router.navigate(['/menu']);
  }

  async copiarCodigo() {
    if (this.professor.codigoCompartilhamento) {
      navigator.clipboard.writeText(this.professor.codigoCompartilhamento).then(() => {
        this.mostrarToast('Código copiado!');
      }).catch(() => {
        this.mostrarToast('Não foi possível copiar.');
      });
    }
  }

  onFotoChange(base64: string | null) {
    this.professor.foto = base64;
    this.professorService.atualizarFoto(this.professor.id, base64 ?? '').subscribe({
      next: (res) => {
        this.professor.foto = res.foto;
        const usuario = this.authService.getUsuario();
        if (usuario) { usuario.foto = res.foto; this.authService.salvarUsuario(usuario); }
      }
    });
  }

  async mostrarToast(mensagem: string) {
    const toast = await this.toastController.create({
      message: mensagem,
      duration: 2000,
      position: 'bottom',
      color: 'success'
    });
    await toast.present();
  }
}
