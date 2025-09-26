const listEl = document.querySelector(".list");

const updateUI = function (dataarr) {
  dataarr.forEach((user) => {
    const card = document.createElement("div");
    card.className = "main";

    card.innerHTML = `
      <h3> ID: ${user.id}</h3>
      <h3>${user.name}</h3>
      <p>Username: ${user.username}</p>
      <p>Email: ${user.email}</p>
      <p>Adress: ${user.address.street}</p>
      <p>Phone: ${user.phone}</p>
      <p>Website: ${user.website}</p>
      <p>Company: ${user.company.name}</p>`;

    listEl.append(card);
  });
};

const getData = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error("Ma'lumot noto'g'ri olib kelindi!");
    }
    const data = await response.json();
    updateUI(data);
  } catch (error) {
    console.log(error.message);
  }
};

getData();
