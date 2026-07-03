import Component from '@glimmer/component';

export default class Counter extends Component {
  <template>
    <button    type="button">{{@count}}</button>
  </template>
}
