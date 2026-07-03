import Component from '@glimmer/component';

interface Signature {
  Args: { name:string };
}

export default class Hello extends Component<Signature> {
  <template>
    <p>Hello,   {{@name}}!</p>
  </template>
}
