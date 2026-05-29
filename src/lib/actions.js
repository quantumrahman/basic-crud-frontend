import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export const createUser = async (data) => {
    'use server';

    const user = Object.fromEntries(data.entries());

    const response = await fetch('http://localhost:5513/users', {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
        },
        body: JSON.stringify(user),
    });
    const result = await response.json();

    if (result.acknowledged) {
        revalidatePath('/');
        redirect('/');
    }
};

export const updateUser = async (id, data) => {
    'use server';

    const user = Object.fromEntries(data.entries());

    const response = await fetch(`http://localhost:5513/users/${id}`, {
        method: 'PATCH',
        headers: {
            'content-type': 'application/json',
        },
        body: JSON.stringify(user),
    });
    
    const result = await response.json();

    if (result.modifiedCount > 0) {
        revalidatePath('/');
        redirect('/');
    }
};

export const deleteUser = async (id) => {
    'use server';

    const response = await fetch(`http://localhost:5513/users/${id}`, {
        method: 'DELETE',
    });
    const result = await response.json();

    if (result.acknowledged && result.deletedCount > 0) {
        revalidatePath('/');
        redirect('/');
    }
};
