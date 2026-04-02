let arr = [
  {
    userName: "Test",
    lastName: "Test",
    email: "test.test@gmail.com"
  },
  {
    userName: "Dmitro",
    lastName: "Porohov",
    email: "dmitro.porohov@yahoo.com"
  },
  {
    userName: "Andrii",
    lastName: "",
    email: "andrii@mail.ru"
  }
];

let reliableEmails = [];
let reg = /^[a-z0-9]+(\.[a-z0-9]+)?@(gmail\.com|yahoo\.com)$/i;

for (let i = 0; i < arr.length; i++) {
  let e = arr[i].email;

  if (reg.test(e)) {
    reliableEmails.push(e);
  }
}

if (reliableEmails.length === 0) {
  console.log("No reliable emails found");
} else {
  console.log("Found " + reliableEmails.length + " reliable email:");

  for (let i = 0; i < reliableEmails.length; i++) {
    console.log(" " + reliableEmails[i]);
  }
}