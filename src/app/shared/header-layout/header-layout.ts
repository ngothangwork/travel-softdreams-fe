import { Component } from '@angular/core';
import {NgOptimizedImage} from '@angular/common';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'header-layout',
  templateUrl: './header-layout.html',
  imports: [
    NgOptimizedImage,
    RouterLink
  ],
  styleUrls: ['./header-layout.css']
})
export class HeaderLayout {

}

