export default function App() {
  const updateUser = async () => {
    try {
      const response = await fetch("http://localhost:3000/users/7977", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Antonio Carlos",
          email: "antonio@gmail.com",
        }),
      });

      const data = await response.json();
      console.log("Usuário Atualizado!", data);
    } catch (error) {
      console.error("Erro: Erro ao atualizar o usuário!", error);
    }
  };

  return <button onClick={updateUser}>Atualizar</button>;
}
