import { Component } from '@angular/core';
import { GifsSideMenuOptions } from "./gifs-side-menu-options/side-menu-options";
import { GifsSideMenuHeader } from "./gifs-side-menu-header/side-menu-header";

@Component({
  selector: 'gifs-side-menu',
  imports: [GifsSideMenuOptions, GifsSideMenuHeader],
  templateUrl: './side-menu.html',
})
export class SideMenu { }
