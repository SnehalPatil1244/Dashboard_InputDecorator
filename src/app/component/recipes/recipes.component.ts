import { Component, Input, OnInit } from '@angular/core';
import { Irecipe } from 'src/app/models/recipe';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.component.html',
  styleUrls: ['./recipes.component.scss']
})
export class RecipesComponent implements OnInit {
  @Input() getRecipe !: Irecipe

  constructor() { }

  ngOnInit(): void {
  }

}
