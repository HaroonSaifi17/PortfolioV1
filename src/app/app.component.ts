import { Component, OnInit} from '@angular/core'
import { LoaderDelayService } from './servicesAndDirectives/loader-delay.service'

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
constructor(loaderDelay:LoaderDelayService){
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.Timer = false
      loaderDelay.loaderDelay = 0
      loaderDelay.loaderDelay1 = '0ms'
    } else {
      loaderDelay.loader()
    }
  }
  Timer: boolean = true
  ngOnInit(): void {
    if (!this.Timer) return
    setTimeout(() => { this.Timer = false },1500)
  }
}
