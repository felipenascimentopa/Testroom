import { AfterViewInit, Component } from '@angular/core';
import { IonApp, IonRouterOutlet, IonIcon, ModalController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  arrowBack, add, createOutline, trashOutline, shareSocialOutline,
  folderOutline, helpCircleOutline, personOutline, copyOutline,
  closeOutline, downloadOutline, keyOutline, listOutline, accessibility
} from 'ionicons/icons';
import { AcessibilidadeService } from './services/acessibilidade.service';

addIcons({ arrowBack, add, createOutline, trashOutline, shareSocialOutline,
  folderOutline, helpCircleOutline, personOutline, copyOutline, closeOutline, downloadOutline, keyOutline, listOutline, accessibility });

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [IonApp, IonRouterOutlet, IonIcon],

})
export class AppComponent implements AfterViewInit {
  private abrindo = false;

  constructor(
    private modalCtrl: ModalController,
    private a11y: AcessibilidadeService
  ) {}

  ngAfterViewInit() {
    this.a11y.carregar();
  }

  async abrirAcessibilidade() {
    if (this.abrindo) return; 
    this.abrindo = true;
    try {
      const { AcessibilidadePage } = await import('./pages/acessibilidade/acessibilidade.page');
      const modal = await this.modalCtrl.create({ component: AcessibilidadePage });
      await modal.present();
    } finally {
      this.abrindo = false;
    }
  }
}