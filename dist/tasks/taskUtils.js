export function processTask(task) {
    const taskType = task.getType();
    console.log(`\nProcessando tarefa: "${task.title}"`);
    console.log(`Tipo: ${taskType}`);
    console.log(`Status atual: ${task.status}`);
    if (taskType === 'bug') {
        console.log('⚠️ ATENÇÃO: Esta é uma tarefa de BUG!');
        console.log('Aplicando validações extras...');
        console.log('Notificando equipe de testes...');
        console.log('Registrando log automático...');
        if (!task.completed) {
            console.log('Bug ainda não foi resolvido!');
        }
        else {
            console.log('Bug foi resolvido com sucesso!');
        }
    }
    else if (taskType === 'feature') {
        console.log('Esta é uma nova funcionalidade!');
        console.log('Processamento flexível...');
        console.log('Pode ser movida livremente entre estados');
    }
    else {
        console.log('Tarefa genérica');
        console.log('Processamento padrão...');
    }
    console.log('✔️ Processamento concluído!\n');
}
