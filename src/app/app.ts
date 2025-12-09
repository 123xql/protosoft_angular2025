import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Management } from './management/management';

export interface User {
  name: string
  sex: string
  city: string
  hobby: string
}

export interface EditUser {
  user: User
  index: number
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Management, Management],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})

export class App {
  protected readonly title = signal('test-app');
  userList: User[] = [
    {
      name: '张三',
      sex: "男",
      city: '合肥',
      hobby: '吃饭'
    },
    {
      name: '李四',
      sex: "男",
      city: '南京',
      hobby: '睡觉'
    },
    {
      name: '王五',
      sex: "男",
      city: '上海',
      hobby: '吃饭，打游戏'
    },
    {
      name: '李四',
      sex: "男",
      city: '南京',
      hobby: '睡觉,打游戏'
    },
  ];

  // 判断是否弹出追加dialog组件.true弹出，false不弹出
  showDialog = signal(false)

  // 创建空的User对象，用于编辑事件时，传递需要编辑的User对象的数据
  user: User = { name: " ", sex: "", city: "", hobby: "" }

  //
  index: number = -1

  //
  editUser: EditUser = { user: this.user, index: this.index }

  //
  showDialogEdit = signal(this.editUser)

  ngOnInit(): void { }

  ngAfterViewChecked(): void { }

}
