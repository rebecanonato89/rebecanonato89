// Trilha de cibersegurança 2027 (página /ciberseguranca e chamada na Home).
// Ao concluir um laboratório: mude `status` para 'Concluído' e preencha `link`
// com o repositório. Para publicar um writeup, adicione um item em `writeupsData`:
//   { title, summary, date: 'Mar 2027', url }
export const phasesData = [
  { name: 'Base', period: 'Jan - Fev 2027', topics: ['OWASP Top 10', 'Autenticação e autorização', 'Criptografia aplicada'] },
  { name: 'AppSec', period: 'Mar - Mai 2027', topics: ['Segurança de APIs', 'Testes de segurança no CI', 'SAST e DAST'] },
  { name: 'Cloud Security', period: 'Jun - Ago 2027', topics: ['IAM', 'Redes e logs em nuvem', 'Infraestrutura como código segura'] },
  { name: 'AI Security', period: 'Set - Nov 2027', topics: ['Prompt injection', 'Vazamento de dados em LLM', 'Guardrails'] },
];

export const labsData = [
  {
    title: 'API vulnerável e corrigida',
    phase: 'Base',
    period: 'Jan - Fev 2027',
    status: 'Planejado',
    description: 'API propositalmente vulnerável e depois corrigida, com cada falha documentada.',
    stack: ['OWASP Top 10', 'Autenticação', 'Autorização', 'Criptografia'],
    link: null,
  },
  {
    title: 'Pipeline com scanner de vulnerabilidades',
    phase: 'AppSec',
    period: 'Mar - Mai 2027',
    status: 'Planejado',
    description: 'Pipeline de CI com scanner de vulnerabilidades e relatório.',
    stack: ['CI/CD', 'SAST', 'DAST', 'Segurança de APIs'],
    link: null,
  },
  {
    title: 'Ambiente em nuvem endurecido',
    phase: 'Cloud Security',
    period: 'Jun - Ago 2027',
    status: 'Planejado',
    description: 'Ambiente em nuvem configurado a partir de um checklist de segurança.',
    stack: ['IAM', 'Redes', 'Logs', 'Infraestrutura como código'],
    link: null,
  },
  {
    title: 'Chatbot com defesas contra prompt injection',
    phase: 'AI Security',
    period: 'Set - Nov 2027',
    status: 'Planejado',
    description: 'Chatbot com defesas contra prompt injection e testes.',
    stack: ['LLMs', 'Prompt injection', 'Guardrails', 'Testes'],
    link: null,
  },
];

export const writeupsData = [];
