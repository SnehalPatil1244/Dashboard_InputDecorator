import { Component, OnInit } from '@angular/core';
import { IPost } from 'src/app/models/posts';
import { postsData } from 'src/app/consts/posts';
import { Irecipe } from 'src/app/models/recipe';
import { recipeData } from 'src/app/consts/recipe';
import { IBlog } from 'src/app/models/blog';
import { BlogData } from 'src/app/consts/blog';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
postArr : Array<IPost> = []
recipeArr : Array<Irecipe> = []
blogArr : Array<IBlog> = []
  constructor() { }

  ngOnInit(): void {
    //API CALl For POST DATA

    this.postArr = postsData
    this.recipeArr = recipeData
    this.blogArr = BlogData
  }

}
