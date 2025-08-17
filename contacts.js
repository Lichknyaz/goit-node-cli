// const fs = require('fs').promises;
// const path = require('path')

import fs from 'node:fs/promises';
import path from "node:path";

const contactsPath = path.join('db', 'contacts.json');

export async function listContacts() {
    // fs.readFile(contactsPath)
    //     .then(data => data.toString())
    //     .catch(err => console.log(err.message));

    try {
        const data = await fs.readFile(contactsPath, 'utf-8');
        return JSON.parse(data);
    }

    catch (err) {
        console.log (err)
    }
}

export async function getContactById(contactId) {
    try {
        const data = await fs.readFile(contactsPath, 'utf-8');
        const parsed_data = JSON.parse(data);
        const contact = parsed_data.find(contact => contact.id === contactId);
        return contact || null;
    }

    catch (err) {
        console.log (err)
    }
}

export async function removeContact(contactId) {
    try {
        const data = await fs.readFile(contactsPath, 'utf-8');
        const parsed_data = JSON.parse(data);
        const contact = parsed_data.find(contact => contact.id === contactId);
        if (!contact) {
            return null
        }
        const new_data = parsed_data.filter(contact => contact.id !== contactId)
        await fs.writeFile(contactsPath, JSON.stringify(new_data, null, 2), 'utf-8');
        return contact
    }

    catch (err) {
        console.log (err)
    }
}

export async function addContact(name, email, phone) {
    const new_contact = {
        id: Date.now().toString(),
        name: name,
        email: email,
        phone: phone
    }
    const data = await fs.readFile(contactsPath, 'utf-8');
    const parsed_data = JSON.parse(data)
    parsed_data.push(new_contact);
    await fs.writeFile(contactsPath, JSON.stringify(parsed_data, null, 2), 'utf-8')
    return new_contact
}
