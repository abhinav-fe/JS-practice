// new UberDriver()
//   .pick("TestUser")
//   .pick("Rahul")
//   .drive(2)
//   .drop("Rahul")
//   .drive(4)
//   .drop("TestUser")
//   .rest(10);

class UberDriver {
  constructor() {
    this.queue = [];
    this.users = new Map();
    this.value = null;
    setTimeout(() => this.runQueue(), 0);
    console.log("start");
  }

  runQueue() {
    const next = () => {
      if (this.queue.length === 0) return;
      const task = this.queue.shift();
      task(next);
    };
    next();
  }

  pick(user) {
    this.queue.push((next) => {
      if (!this.users.has(user)) {
        this.users.set(user, true);
        console.log(`user ${user} is picked`);
      } else {
        console.log("user already boarded");
      }
      next();
    });
    return this;
  }

  drive(time, message) {
    this.queue.push((next) => {
      setTimeout(() => {
        console.log(message);
        next();
      }, time * 1000);
    });
    return this;
  }

  drop(user) {
    this.queue.push((next) => {
      if (this.users.has(user)) {
        this.users.delete(user);
        console.log(`Drop ${user}`);
      } else {
        console.log("no user found");
      }
      next();
    });
    return this;
  }
}
console.log("start");

new UberDriver()
  .pick("TestUser")
  .pick("Rahul")
  .drive(2, "driving")
  .drop("Rahul")
  .drive(4, "driving")
  .drop("TestUser");
//   .rest(10);
//   const driveOwn = new UberDriver().drive(2);
//   console.log("driveOwn", driveOwn);
