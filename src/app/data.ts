export interface User{
  name: string
  sex: string
  city: string
  hobby: string
}

export class data{
    userList: User[] = [
          {
            name: '张三',
            sex: "男",
            city: '合肥',
            hobby: '看书'
          },
          {
            name: '李四',
            sex: "男",
            city: '南京',
            hobby: '读报'
          },
          {
            name: '王五',
            sex: "男",
            city: '上海',
            hobby: '打篮球'
          },
          {
            name: '李芳',
            sex: "男",
            city: '合肥',
            hobby: '跳舞'
          }
        ];
}