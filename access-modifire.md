# Access Modifiers in TypeScript OOP: `public`, `private`, `protected`, and `readonly`



Access Modifiers in TypeScript are used to control how class properties and methods can be accessed. We can tell who can access a  properties and methods by using `Access Modifiers`. TypeScript has four commonly used modifiers: `public`, `private`, `protected`, and `readonly`.

## Explanation

### 1. Public

The `public` modifier allows a property or method to be accessed from anywhere and  we can access outside from the class. It is the default access modifier in TypeScript.

```typescript
class Person {
  public name: string = "Hamim";

}

const person = new Person();
console.log(person.name);
```

### 2. Private

If we use the `private` modifier, we can access a property or method within the same class. It cannot be accessed directly from outside the class or from subclasses.

```typescript
class Person {
  private nid: number = 2123;

  public getNID() {
    return this.nid;
  }
}

const person1 = new Person();
console.log(person1.getNID());
```

### 3. Protected

The `protected` modifier allows access within the same class and its subclasses, but not from outside the class.

```typescript
class Employee {
  protected salary: number = 30000;
}

class Manager extends Employee {
  getSalary() {
    console.log(this.salary);
  }
}

const manager = new Manager();
manager.getSalary();
```

### 4. Readonly

The `readonly` modifier allows a property to be assigned during declaration or inside the constructor. After initialization, its value cannot be reassigned.

```typescript
class Person {
  constructor(readonly id: number) {
    this.id = id;
  }
}

const person = new Person(101);
console.log(person.id);
```
