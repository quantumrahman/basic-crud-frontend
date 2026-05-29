export const getUsers = async () => {
    const response = await fetch('http://localhost:5513/users');
    const result = await response.json();
    return result;
};

export const getUserById = async (id) => {
    const response = await fetch(
        `http://localhost:5513/users/${id}`,
    );
    const result = await response.json();
    return result;
};
