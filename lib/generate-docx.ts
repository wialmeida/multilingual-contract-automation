import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
import fs from "fs";

export function generateDocxFromTemplate({
  templatePath,
  data,
}: {
  templatePath: string;
  data: Record<string, unknown>;
}): Buffer {
  const content = fs.readFileSync(templatePath, "binary");
  const zip = new PizZip(content);
  const doc = new Docxtemplater(zip, {
    paragraphLoop: true,
    linebreaks: true,
    // Usar delimitadores {{ }} conforme a spec e o README
    delimiters: { start: "{{", end: "}}" },
    nullGetter() {
      return "";
    },
  });
  doc.render(data);
  const buf = doc.getZip().generate({
    type: "nodebuffer",
    compression: "DEFLATE",
  });
  return buf as Buffer;
}
