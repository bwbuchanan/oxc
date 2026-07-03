import Component from '@glimmer/component';

export default class ExampleComponent extends Component {
  // deliberately malformed
  get myGetter() {
      return {   "foo"   : 1, "bar": 2 };
  }

  <template>
    <div class="my-content">
      <div    class="other-div">
      {{this.myGetter.foo}}
      </div>
    </div>
  </template>
}
