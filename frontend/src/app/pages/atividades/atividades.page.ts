import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons,
  IonIcon, IonLoading
} from '@ionic/angular/standalone';
import { ActivatedRoute, Router } from '@angular/router';
import { AtividadeService } from '../../services/atividade.service';
import { AtividadeResumo } from '../../model/atividade.model';
import { AlertController, LoadingController, ToastController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  arrowBack, downloadOutline, keyOutline, trashOutline, eyeOutline, add, createOutline
} from 'ionicons/icons';

interface GrupoAtividade {
  grupoId: string | null;
  versoes: AtividadeResumo[];
}

@Component({
  selector: 'app-atividades',
  templateUrl: './atividades.page.html',
  styleUrls: ['./atividades.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons,
    IonIcon, IonLoading
  ]
})
export class AtividadesPage implements OnInit {
  grupos: GrupoAtividade[] = [];
  novoGrupoId: string | null = null;

  constructor(
    private atividadeService: AtividadeService,
    private router: Router,
    private route: ActivatedRoute,
    private alertCtrl: AlertController,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {
    addIcons({ arrowBack, downloadOutline, keyOutline, trashOutline, eyeOutline, add, createOutline });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.novoGrupoId = params['novo'] || null;
      this.carregar();
    });
  }

  ionViewWillEnter() {
    this.novoGrupoId = this.route.snapshot.queryParamMap.get('novo');
    this.carregar();
  }

  async carregar() {
    const loading = await this.loadingCtrl.create({ message: 'Carregando...' });
    await loading.present();
    this.atividadeService.listar().subscribe({
      next: (lista) => {
        this.grupos = this.agrupar(lista);
        loading.dismiss();
        if (this.novoGrupoId) {
          setTimeout(() => this.destacarNovoGrupo(), 300);
        }
      },
      error: async () => {
        loading.dismiss();
        await this.toast('Falha ao carregar atividades.', 'danger');
      }
    });
  }

  private agrupar(lista: AtividadeResumo[]): GrupoAtividade[] {
    const mapa = new Map<string, GrupoAtividade>();
    for (const a of lista) {
      const key = a.grupoId || `single-${a.id}`;
      if (!mapa.has(key)) {
        mapa.set(key, { grupoId: a.grupoId ?? null, versoes: [] });
      }
      mapa.get(key)!.versoes.push(a);
    }
    for (const g of mapa.values()) {
      g.versoes.sort((x, y) => x.id - y.id);
    }
    return Array.from(mapa.values());
  }

  private destacarNovoGrupo() {
    const el = document.getElementById('grupo-' + this.novoGrupoId);
    if (!el) return;

    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.add('novo-destaque');

    setTimeout(() => el.classList.remove('novo-destaque'), 4000);

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {},
      replaceUrl: true
    });
  }

  getTituloGrupo(g: GrupoAtividade): string {
    const base = g.versoes[0]?.titulo?.replace(/\s*\(Versão \d+\)\s*$/, '') ?? 'Atividade';
    return base;
  }

  visualizar(a: AtividadeResumo) {
    this.router.navigate(['/visualizar-atividade', a.id]);
  }

  abrirEditorWord(a: AtividadeResumo) {
    this.router.navigate(['/editor-word', a.id]);
  }

  baixarPdf(a: AtividadeResumo) {
    this.abrirEditorWord(a);
  }

  baixarGabarito(a: AtividadeResumo) {
    this.router.navigate(['/editor-word', a.id], { queryParams: { tipo: 'gabarito' } });
  }

  async excluirGrupo(g: GrupoAtividade) {
    const alert = await this.alertCtrl.create({
      header: 'Excluir atividade',
      message: `Excluir ${g.versoes.length} versão(ões) desta atividade?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Excluir', role: 'destructive' }
      ]
    });
    await alert.present();
    const { role } = await alert.onDidDismiss();
    if (role === 'destructive') await this.confirmarExclusao(g);
  }

  private async confirmarExclusao(g: GrupoAtividade) {
    const loading = await this.loadingCtrl.create({ message: 'Excluindo...' });
    await loading.present();
    try {
      for (const v of g.versoes) {
        await this.atividadeService.excluir(v.id).toPromise();
      }
      loading.dismiss();
      this.carregar();
    } catch {
      loading.dismiss();
      await this.toast('Erro ao excluir.', 'danger');
    }
  }

  private async toast(msg: string, color: string = 'danger') {
    const t = await this.toastCtrl.create({ message: msg, duration: 2000, color });
    await t.present();
  }

  adicionar() {
    this.router.navigate(['/gerar-atividade']);
  }

  voltar() {
    this.router.navigate(['/menu']);
  }
}