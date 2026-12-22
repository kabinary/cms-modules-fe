import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { AppRoutes } from '../../../enums/AppRoutes.enum';

@Component({
  selector: 'app-module-installation-guide',
  standalone: false,
  
  templateUrl: './module-installation-guide.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './module-installation-guide.component.css'
})
export class ModuleInstallationGuideComponent {
  @Input() moduleName: string = 'Kabinary';
  @Input() moduleDemoRoute: string = "";
  @Input() moduleLicenseRoute: string = "";
  modulesDownloadsRepository: string = "https://github.com/kabinary/cms-modules-downloads/tree/main/downloads";
  
  appRoutes: typeof AppRoutes = AppRoutes;
  joomlaExtensionsDirectoryUrl: string = "https://extensions.joomla.org";
}
