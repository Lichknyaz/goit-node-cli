import { program } from "commander";
import  {listContacts, getContactById, removeContact, addContact} from "./contacts.js"

program
  .option("-a, --action <type>", "choose action")
  .option("-i, --id <type>", "user id")
  .option("-n, --name <type>", "user name")
  .option("-e, --email <type>", "user email")
  .option("-p, --phone <type>", "user phone");

program.parse();

const options = program.opts();

async function invokeAction({ action, id, name, email, phone }) {
  switch (action) {
    case "list":
        const contacts = await listContacts();
        console.table(contacts);
      break;

    case "get":
      const contact_data = await getContactById(id)
        console.table(contact_data)
      break;

    case "add":
        const added_contact = await addContact(name, email, phone)
        console.table(added_contact)
      break;

    case "remove":
        const removed_contact = await removeContact(id)
        console.table(removed_contact)
      break;

    default:
      console.warn("\x1B[31m Unknown action type!");
  }
}

invokeAction(options);
