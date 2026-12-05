import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons, IonIcon,
  AlertController, LoadingController
} from '@ionic/angular/standalone';
import { ActivatedRoute, Router } from '@angular/router';
import { QuestaoService } from '../../services/questao.service';
import { QuestaoModel } from '../../model/questao.model';
import { addIcons } from 'ionicons';
import { pencil, trash, arrowBack, add, createOutline, trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-questao',
  templateUrl: './questao.page.html',
  styleUrls: ['./questao.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons, IonIcon, CommonModule]
})
export class QuestaoPage {
  questoes: QuestaoModel[] = [];
  categoriaId: number | null = null;

  constructor(
    private questaoService: QuestaoService,
    private route: ActivatedRoute,
    private router: Router,
    private alertCtrl: AlertController,
    private loadingCtrl: LoadingController
  ) {
    addIcons({ pencil, trash, arrowBack, add, createOutline, trashOutline });
  }

  ionViewWillEnter() {
    const param = this.route.snapshot.queryParamMap.get('categoriaId');
    this.categoriaId = param ? +param : null;
    this.carregar();
  }

  async carregar() {
    const loading = await this.loadingCtrl.create({ message: 'Carregando...' });
    await loading.present();

    const obs = this.categoriaId
      ? this.questaoService.listarPorCategoria(this.categoriaId)
      : this.questaoService.listar();

    obs.subscribe({
      next: async (data) => {
        this.questoes = data;
        await loading.dismiss();
      },
      error: async () => {
        await loading.dismiss();
        const alert = await this.alertCtrl.create({
          header: 'Erro',
          message: 'Falha ao carregar questões.',
          buttons: ['OK']
        });
        await alert.present();
      }
    });
  }

  getCategoriasNomes(categorias: any[]): string {
    return categorias?.map(c => c.nome).join(', ') || '';
  }

  adicionar() {
    this.router.navigate(['/questao-form']);
  }

  editar(id: number) {
    this.router.navigate(['/questao-form', id]);
  }

  async excluir(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar exclusão',
      message: 'Deseja realmente excluir esta questão?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Excluir', role: 'confirm' }
      ]
    });
    await alert.present();

    const { role } = await alert.onDidDismiss();
    if (role === 'confirm') {
      await this.confirmarExcluir(id);
    }
  }

  async confirmarExcluir(id: number) {
    const loading = await this.loadingCtrl.create({ message: 'Excluindo...' });
    await loading.present();

    this.questaoService.excluir(id).subscribe({
      next: async () => {
        await loading.dismiss();
        this.carregar();
      },
      error: async (err) => {
        await loading.dismiss();
        const alert = await this.alertCtrl.create({
          header: 'Erro',
          message: err.error?.message || 'Falha ao excluir.',
          buttons: ['OK']
        });
        await alert.present();
      }
    });
  }

  voltar() {
    this.router.navigate(['/menu']);
  }
}