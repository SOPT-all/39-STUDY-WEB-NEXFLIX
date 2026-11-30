import ts from 'typescript';
import { exercises, type Exercise } from '../../presentation';

// 과제 편집기에 입력한 코드를 검사합니다.
// 입력한 코드를 서버에서 실행하지는 않고, 문법을 확인한 뒤 기본 코드·예제 코드와 같은 형태인지 비교합니다.

function parse(code: string, kind: Exercise['kind']) {
  const cleaned = code.replace(/,(\s*[\]\)}])/g, '$1');
  const text = kind === 'statements' ? 'async function Page() {\n' + cleaned + '\n}' : cleaned;
  return ts.createSourceFile('exercise.tsx', text, ts.ScriptTarget.ESNext, true, ts.ScriptKind.TSX);
}

function normalize(file: ts.SourceFile) {
  const printer = ts.createPrinter({ removeComments: true });
  const printed = ts.createSourceFile('exercise.tsx', printer.printFile(file), ts.ScriptTarget.ESNext, true, ts.ScriptKind.TSX);
  function tokens(node: ts.Node): string[] {
    if (ts.isStringLiteral(node)) return [JSON.stringify(node.text)];
    if (node.kind === ts.SyntaxKind.JsxText) {
      const value = node.getText(printed).trim();
      return value ? [JSON.stringify(value)] : [];
    }
    // 타입 표기는 비교에서 뺍니다. (request: Request) 와 (request) 를 같은 코드로 봅니다.
    if (ts.isTypeNode(node)) return [];
    const children = node.getChildren(printed);
    return children.length ? children.flatMap(tokens) : [node.getText(printed)];
  }
  return JSON.stringify(tokens(printed).filter((token) => token !== ':'));
}

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  const exercise = exercises.find(({ id }) => id === input?.id);
  if (!exercise || typeof input?.code !== 'string' || input.code.length > 6000) {
    return Response.json({ error: '과제를 선택하고 6,000자 이내로 코드를 입력하세요.' }, { status: 400 });
  }

  const file = parse(input.code, exercise.kind);
  const compiled = ts.transpileModule(file.text, {
    fileName: file.fileName,
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ESNext },
    reportDiagnostics: true,
  });
  const error = compiled.diagnostics?.find(({ category }) => category === ts.DiagnosticCategory.Error);
  if (error) {
    return Response.json({ error: ts.flattenDiagnosticMessageText(error.messageText, '\n') }, { status: 400 });
  }

  const source = normalize(file);
  const matches = (code: string) => source === normalize(parse(code, exercise.kind));
  const base = matches(exercise.starter);
  const added = [exercise.answer, ...(exercise.alternatives ?? [])].some(matches);

  if (!base && !added) {
    return Response.json({
      error: 'TSX 문법에 문제는 없습니다. 이 미리보기에서 지원하는 예제 형태는 아래 해설에서 확인할 수 있습니다.',
    }, { status: 422 });
  }

  const query = new URLSearchParams({ mission: exercise.id, exercise: '1', block: added ? '1' : '0' });
  return Response.json({ preview: '/preview?' + query });
}
