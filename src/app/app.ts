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

  // 存储数据的数组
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
      sex: "女",
      city: '背景',
      hobby: '打游戏'
    },
  ];

  // 判断是否弹出追加dialog组件.true弹出，false不弹出
  showDialog = signal(false)

  // 创建空的User对象，用于编辑事件时，传递需要编辑的User对象的数据
  user: User = { name: " ", sex: "", city: "", hobby: "" }

  // 编辑对象在数组的索引
  index: number = -1

  // 创建editUser对象，存储编辑对象和他的索引
  editUser: EditUser = { user: this.user, index: this.index }

  // 标识，存在User数据，且index不为-1时，Dialog组件执行编辑功能，使用signal共享变量
  showDialogEdit = signal(this.editUser)

  ngOnInit(): void { }

  ngAfterViewChecked(): void { }

}
