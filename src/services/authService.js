export const login = async (email, senha) => {
    const response = await fetch('http://localhost:8080/Login', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha })
    });

    if (!response.ok) throw new Error("Falha no login");

    const data = await response.json();
        localStorage.setItem('token', data.token);
    localStorage.setItem('idUsuario', data.idUsuario); 
    
    return data;
};