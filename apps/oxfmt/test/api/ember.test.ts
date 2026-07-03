import { describe, expect, it } from "vitest";
import { format } from "../../dist/index.js";

describe("Ember support", () => {
  describe("Basic", () => {
    it("should format `.gjs` with `ember: {}` (defaults)", async () => {
      const input = `import Component from '@glimmer/component';

export default class ExampleComponent extends Component {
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
`;
      const result = await format("ExampleComponent.gjs", input, { ember: {} });
      expect(result.errors).toStrictEqual([]);
      expect(result.code).toMatchSnapshot();
    });

    it("should format `.gjs` with `ember: true` (defaults, equivalent to `{}`)", async () => {
      const input = `export const Greeting = <template>
  <p>Hello,   {{@name}}!</p>
</template>;
`;
      const trueResult = await format("Greeting.gjs", input, { ember: true });
      const objectResult = await format("Greeting.gjs", input, { ember: {} });
      expect(trueResult.errors).toStrictEqual([]);
      expect(objectResult.errors).toStrictEqual([]);
      // `ember: true` should produce the same output as `ember: {}`
      expect(trueResult.code).toBe(objectResult.code);
    });

    it("should format `.gts` with `ember: {}` (defaults)", async () => {
      const input = `import Component from '@glimmer/component';

interface Signature {
  Args: { name:string };
}

export default class Hello extends Component<Signature> {
  <template>
    <p>Hello,   {{@name}}!</p>
  </template>
}
`;
      const result = await format("Hello.gts", input, { ember: {} });
      expect(result.errors).toStrictEqual([]);
      expect(result.code).toMatchSnapshot();
    });

    it("should respect `ember.templateSingleQuote`", async () => {
      const input = `export const Card = <template>
  <div class="card">{{yield}}</div>
</template>;
`;
      const defaultQuotes = await format("Card.gjs", input, { ember: {} });
      const singleQuotes = await format("Card.gjs", input, {
        ember: { templateSingleQuote: true },
      });
      expect(defaultQuotes.errors).toStrictEqual([]);
      expect(singleQuotes.errors).toStrictEqual([]);
      expect(defaultQuotes.code).toContain(`class="card"`);
      expect(singleQuotes.code).toContain(`class='card'`);
    });
  });

  describe("Gating", () => {
    it("should error on `.gjs` without `ember` option", async () => {
      const input = `export const Empty = <template>x</template>;
`;
      const result = await format("Empty.gjs", input);
      expect(result.code).toBe(input); // unchanged
      expect(result.errors.length).toBe(1);
      expect(result.errors[0].message).toMatch(/`ember` plugin is not enabled/);
    });

    it("should error on `.gts` with `ember: false` (explicitly disabled)", async () => {
      const input = `export const Empty = <template>x</template>;
`;
      const result = await format("Empty.gts", input, { ember: false });
      expect(result.code).toBe(input); // unchanged
      expect(result.errors.length).toBe(1);
      expect(result.errors[0].message).toMatch(/`ember` plugin is not enabled/);
    });
  });
});
