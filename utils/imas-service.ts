import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

export async function getSchemas() {
    const __filename = fileURLToPath(import.meta.url); // get the resolved path to the file
    const __dirname = path.dirname(__filename); // get the name of the directory

    const schemasDir = path.join(__dirname, '../schemas');
    const docsDir = path.join(__dirname, '../docs');

    try {
        // Read schemas and docs directories
        const schemaFolders = fs.readdirSync(schemasDir, { withFileTypes: true })
            .filter(dirent => dirent.isDirectory())
            .map(dirent => dirent.name);

        const docFiles = fs.readdirSync(docsDir, { withFileTypes: true })
            .filter(dirent => dirent.isFile() && dirent.name.endsWith('.md'))
            .map(dirent => dirent.name.replace('.md', ''));

        // Combine schema folders and documentation files into a single list
        const allSchemas = Array.from(new Set([...schemaFolders, ...docFiles]));

        // Create a list of schema objects
        const schemas = allSchemas.map(name => ({
            name,
            hasSchema: schemaFolders.includes(name),
            hasDocumentation: docFiles.includes(name)
        }));

        // Return the list as a JSON string
        return schemas;
    } catch (error) {
        console.error('Error reading schemas or docs:', error);
        throw error;
    }
}

export async function getSchemaDetails(name: string) {
    const __filename = fileURLToPath(import.meta.url); // get the resolved path to the file
    const __dirname = path.dirname(__filename); // get the name of the directory

    const schemasDir = path.join(__dirname, '../schemas');
    const docsDir = path.join(__dirname, '../docs');

    try {
        // Check if the schema folder exists
        const schemaPath = path.join(schemasDir, name);
        const hasSchema = fs.existsSync(schemaPath) && fs.lstatSync(schemaPath).isDirectory();

        // Check if the documentation file exists
        const docPath = path.join(docsDir, `${name}.md`);
        const hasDocumentation = fs.existsSync(docPath) && fs.lstatSync(docPath).isFile();

        // Read the documentation content if it exists
        let documentation = null;
        if (hasDocumentation) {
            documentation = fs.readFileSync(docPath, 'utf-8');
        }

        // Read the schema content if it exists
        let schema = null;
        if (hasSchema) {
            // return the XSD schema as a string
            const schemaFiles = fs.readdirSync(schemaPath, { withFileTypes: true })
                .filter(dirent => dirent.isFile() && dirent.name.endsWith('.xsd'))
                .map(dirent => dirent.name);
            if (schemaFiles.length > 0) {
                const schemaFilePath = path.join(schemaPath, schemaFiles[0]);
                schema = fs.readFileSync(schemaFilePath, 'utf-8');
            }
        }

        return {
            name,
            hasSchema,
            hasDocumentation,
            documentation,
            schema
        };
    } catch (error) {
        console.error(`Error retrieving details for schema ${name}:`, error);
        throw error;
    }
}