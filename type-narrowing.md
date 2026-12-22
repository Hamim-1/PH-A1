# Type Narrowing in TypeScript: 



Type Narrowing  in TypeScript  allows us to make a variable's type more specific within a particular block of code. It helps TypeScript understand which type of value this is . We use type narrowing  especially  when we  working with union types.

## Practical examples

### 1. Using `typeof`

We can use  `typeof` to check a variable type. For example: we have to variable that can be `string` or `number`. We  use `typeof` to narrow the variable's type.

```typescript
function printValue(value: string | number): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2));
  }
}

printValue("hello");
printValue(25.567);
```

Here, TypeScript understands that `value` is a string inside the `if` block and a number inside the `else` block.

### 2. Using `instanceof`

The `instanceof` operator checks  a object belongs to a particular class or not.

```typescript
class Car {
  drive() {
    console.log("Driving a car!");
  }
}

class Bike {
  pedal() {
    console.log("Riding a bike!");
  }
}

function startVehicle(vehicle: Car | Bike) {
  if (vehicle instanceof Car) {
    vehicle.drive();
  } else {
    vehicle.pedal();
  }
}
```

### 3. Using the `in` Operator

We use `in` operator to  checks a property exists in an object or not.

```typescript
type Admin = {
  name: string;
  role: string;
};

type User = {
  name: string;
  email: string;
};

function getInfo(person: Admin | User) {
  if ("role" in person) {
    console.log(person.role);
  } else {
    console.log(person.email);
  }
}
```
