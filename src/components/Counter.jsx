import { Component } from "react";

export class Counter extends Component {
  // constructor(x, y) {
  //     this.x = x;
  //     this.y= y
  // }

  // В реакті можна не створювати компонент,
  // він створюється автоматично під капотом

  state = {
    number: this.props.valye,
    test: "test",
  };

  add = () => {
    // return (this.state.number += 1);
    // Такий спосіб зміни внутрішнього стану ну спрацює у
    //  реакті, для того щоб змінити state тареба використовувати

    // this.setState({ number: 1 });
    // Цей спосіб зміни state підходити якщо ми хочемо
    // змінити значення не привязуючись до поточного

    // Якщо хочемо оновити state використовуючи попереднє
    // значання state'у, то передемаємо в setState колбек

    this.setState((prevState) => {
      return {
        number: prevState.number + 1,
      };
    });
  };

  minus = () => {
    this.setState((prevState) => {
      return {
        number: prevState.number - 1,
      };
    });
  };
  render() {
    console.log(this.props);
    return (
      <div>
        <button onClick={this.minus}>Minus</button>
        <p>{this.state.number}</p>
        <button onClick={this.add}>Add</button>
      </div>
    );
  }
}
