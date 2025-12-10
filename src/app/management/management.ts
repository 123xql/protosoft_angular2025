import { Component, EventEmitter, Input, OnChanges, OnInit, Output, output, SimpleChanges, WritableSignal } from '@angular/core';
import { EditUser, User } from '../app';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Dialog } from '../dialog/dialog';

@Component({
  selector: 'app-management',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, Dialog],
  templateUrl: './management.html',
  styleUrl: './management.scss',
})
export class Management implements OnInit {

  // 获取存储在app.ts中名为userList数组中的数据，存储在management.ts的userList中
  @Input("userList") userList: User[] = []

  // 获取存储在app.ts中名为showDialog中的数据,判断是否弹出dialog组件.true弹出，false不弹出
  @Input() showDialog!: WritableSignal<boolean>;

  // 获取存储需要编辑的User对象和其在userList中存储位置的索引的变量showDialogEdit。
  @Input() showDialogEdit!: WritableSignal<EditUser>;

  // 已被选中的行的数据在userList中索引的集合
  selectedIndexes: number[] = [];

  selectName: string = ""

  isGetData = true

  // 只有点击提交按钮后才为 true
  isSubmitted = false;

  // 创建表单
  contactForm: FormGroup = new FormGroup({
    name: new FormControl("",
      Validators.required
    )
  })

  ngOnInit(): void {

  }

  get name() {
    return this.contactForm.get('name');
  }

  /**
   *  检索按钮实现监听，筛选表格数据为查询对象
   */
  onSearch() {
    // 标记为已提交
    this.isSubmitted = true;

    this.selectName = this.contactForm.value.name

  }

  isExitedName(name: string) {
    for (let item of this.userList) {
      if (item.name === name) {
        this.isGetData = true
        return true
      }
    }

    this.isGetData = false
    return false
  }

  /**
   * 输入框内容改变事件监听，当输入空内容变为空时，更改检索标识，让表格数据变为全部数据的展示
   * @param event 输入框内容改变事件对象
   */
  onInputChange(event: Event) {
    const input = event.target as HTMLInputElement
    this.isGetData = true
    this.selectName = input.value
    if (input.value != "") {
      console.log("执行", input.value, this.selectName)
      this.isExitedName(this.selectName)
    }
  }

  /**
   * 点击追加按钮，弹出追加dialog组件
   */
  onAdd() {
    this.showDialog.set(true)
  }

  /**
   * 编辑按钮的事件监听，点击后弹出追加Dialog（与追加共用一个组件，但是实现功能不同），并将需要修改的User对象和索引存储到showDialogEdit中
   * @param i 需要编辑的行数据在userList存储的位置的索引
   */
  onEdit(i: number) {
    this.showDialog.set(true)

    const newEditUser: EditUser = { user: this.userList[i], index: i }
    this.showDialogEdit.set(newEditUser)
  }

  /**
   * 操作一栏的删除按钮的监听，点击删除单行数据
   * @param i 需要删除的行数据在userList存储的位置的索引
   */
  onDel(i: number) {
    this.userList.splice(i, 1)
    console.log(this.userList)
  }

  /**
   * 全部删按钮的事件监听，点击后删除数组中选中的数据
   */
  onDelAll() {
    this.userList = this.userList.filter((_, index) =>
      !this.selectedIndexes.includes(index)
    );
    this.isExitedName(this.selectName)
    this.selectedIndexes = []; // 清空选中
  }

  /**
   * 判断是否全选
   * @returns 返回值为Boolean类型，true为全选，false为不是全选
   */
  isAllSelected(): boolean {
    if(this.selectName!=""){
       return this.userList.length > 0 &&
      this.selectedIndexes.length === this.userList
      .filter(item=>item.name==this.selectName).length;
    }else{
      return this.selectedIndexes.length === this.userList.length;
    }
   
  }

  /**
   * 判断是否部分选中（显示横线状态）
   * @returns 返回值为Boolean类型，true为部分选中，false不是部分选中
   */
  isIndeterminate(): boolean {
    if(this.selectName==""){
      return this.selectedIndexes.length > 0 &&
      this.selectedIndexes.length < this.userList.length;
    }else{
      return this.selectedIndexes.length > 0 &&
      this.selectedIndexes.length < this.userList
      .filter(item=>item.name==this.selectName).length;
    }
    
  }

  /**
   * 全选/取消全选
   * @param event 通用事件对象
   */
  toggleSelectAll(event: Event) {
    const checkbox = event.target as HTMLInputElement;

    if (checkbox.checked) {

      // 全选
      if (this.selectName == "") {
        this.selectedIndexes = this.userList.map((_, index) => index);
      } else {
        this.selectedIndexes = this.userList
          .map((_, index) => index)
          .filter(index => this.userList[index].name == this.selectName);
      }

    } else {

      // 取消全选
      this.selectedIndexes = [];
    }

    console.log('全选状态：', this.selectedIndexes);
  }


  /**
   * 单行选中事件监听函数
   * @param index 索引，指引该行数据在userList中的那一行
   * @param event 通用事件对象
   */
  onCheckboxChange(index: number, event: Event) {
    const checkbox = event.target as HTMLInputElement;

    // 当选中某行，如果index不在selectedIndexes中，添加；取消某行过滤selectedIndexes中对用的索引
    if (checkbox.checked) {
      if (!this.selectedIndexes.includes(index)) {
        this.selectedIndexes.push(index);
      }
    } else {
      this.selectedIndexes = this.selectedIndexes.filter(i => i !== index);
    }

    console.log('当前选中：', this.selectedIndexes);
  }


}
