import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, WritableSignal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { EditUser, User } from '../app';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss',
})
export class Dialog implements OnInit {

  // 获取存储在app.ts中名为userList数组中的数据，存储在management.ts的userList中
  @Input("userList") userList: User[] = []

  // 获取存储在app.ts中名为showDialog中的数据,判断是否弹出dialog组件.true弹出，false不弹出,// 点击ok按钮，追加新信息
  @Input() showDialog!: WritableSignal<boolean>;

  // 获取存储需要编辑的User对象和其在userList中存储位置的索引的变量showDialogEdit。
  @Input() showDialogEdit!: WritableSignal<EditUser>;

  private readonly HOBBY_LABELS: Record<string, string> = {
    eating: '吃饭',
    sleeping: '睡觉',
    gaming: '打游戏'
  };

  contactForm: FormGroup
  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ["", Validators.required],
      sex: ["", Validators.required],
      city: ["", Validators.required],
      hobby: this.fb.group({
        eating: [""],
        sleeping: [""],
        gaming: [""],
      })

    })
  }

  // 初始化组件，如果是组件实现编辑，往组件中预填充数据
  ngOnInit(): void {
    if (this.showDialogEdit().index != -1) {
      this.contactForm.patchValue({
        name: this.showDialogEdit().user.name,
        sex: this.showDialogEdit().user.sex,
        city: this.showDialogEdit().user.city,
        hobby: {
          eating: this.showDialogEdit().user.hobby.includes("吃饭"),
          sleeping: this.showDialogEdit().user.hobby.includes("睡觉"),
          gaming: this.showDialogEdit().user.hobby.includes("打游戏")
        }
      })
    }
  }


  /**
   * 点击OK按钮，执行的对话框表单提交函数:
   *    1.若接受的showDialogEdit为空(showDialogEdit中的index为-1)，表示执行追加.
   *    2.若接受的showDialogEdit不为为空(showDialogEdit中的index不为-1)，表示执行编辑，编辑成功后清空showDialogEdit
   */
  onSubmit() {
    console.log('原始表单数据：', this.contactForm.value);

    // 调用转换方法,转换数据
    const transformedData = this.transformData(this.contactForm.value);
    console.log('转换后的数据：', transformedData);

    // 如果是追加，向数组中添加数据，不是则修改数据
    if (this.showDialogEdit().index == -1) {

      this.userList.push({ name: transformedData.name, sex: transformedData.sex, city: transformedData.city, hobby: transformedData.hobbies })
      
      console.log(this.userList)
    } else {
      const i = this.showDialogEdit().index
      this.userList[i] = { name: transformedData.name, sex: transformedData.sex, city: transformedData.city, hobby: transformedData.hobbies }
      console.log(this.userList)

      // 清空showDialogEdit
      console.log(this.showDialogEdit().user, this.showDialogEdit().index)
      this.cleanShowDialogEdit()
    }
    // 追加成功，弹窗取消
    this.showDialog.set(false);
  }

  /**
   * 点击close按钮，关闭dialog组件,若showDialogEdit中数据不为空，直接关闭，那么showDialogEditde 索引改为-1，表示没数据
   */
  onClose() {

    if (this.showDialogEdit().index != -1) {
      this.cleanShowDialogEdit()
    }
    console.log(this.showDialogEdit().user, this.showDialogEdit().index)
    this.showDialog.set(false)
  }

  /**
   * 清空showDialogEdit的方法函数
   */
  cleanShowDialogEdit() {
    const user: User = { name: " ", sex: "", city: "", hobby: "" }
    const newEditUser: EditUser = { user: user, index: -1 }
    this.showDialogEdit.set(newEditUser)
  }

  /**
   * 将hobby中的eating，sleeping，gaming，根据true 或 false，将其转化为字符串，用逗号连接，并添加参数formValue中，返回
   * @param formValue 表单对象的值
   * @returns 添加hobbies: hobbiesString后的formValue
   */
  transformData(formValue: any) {

    // 获取数据流，筛选数据流，对数据流的数据进行更改
    const hobbies = Object.entries(formValue.hobby)
      .filter(([_, value]) => value === true)
      .map(([key]) => this.HOBBY_LABELS[key]);

    const hobbiesString = hobbies.join('、');

    return {
      ...formValue,
      hobbies: hobbiesString
    };
  }

  get name() {
    return this.contactForm.get("name")
  }

  get sex() {
    return this.contactForm.get("sex")
  }

  get city() {
    return this.contactForm.get("city")
  }

}
