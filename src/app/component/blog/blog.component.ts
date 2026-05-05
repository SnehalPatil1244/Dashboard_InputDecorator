import { Component, Input, OnInit } from '@angular/core';
import { IBlog } from 'src/app/models/blog';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent implements OnInit {
@Input() getblog !: IBlog
  constructor() { }

  ngOnInit(): void {
  }

}
