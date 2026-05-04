import { Component, OnInit } from '@angular/core';
import { IPost } from 'src/app/models/posts';
import { postsData } from 'src/app/consts/posts';
import { Irecipe } from 'src/app/models/recipe';
import { recipeData } from 'src/app/consts/recipe';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
postArr : Array<IPost> = []
recipeArr : Array<Irecipe> = []
  constructor() { }

  ngOnInit(): void {
    //API CALl For POST DATA

    this.postArr = postsData
    this.recipeArr = recipeData
  }

}
