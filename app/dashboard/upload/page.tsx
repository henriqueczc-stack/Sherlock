"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, FileSpreadsheet, Link2, CheckCircle2, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DataLabPage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [lmsUrl, setLmsUrl] = useState("");
  const [lmsApiKey, setLmsApiKey] = useState("");
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        alert(`✅ ${data.message}\n${data.count} alunos importados com sucesso!`);
        router.push("/dashboard/students");
      } else {
        alert(`❌ Erro: ${data.error}`);
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("❌ Erro ao fazer upload do arquivo.");
    } finally {
      setUploading(false);
    }
  };

  const handleLmsConnect = () => {
    if (!lmsUrl || !lmsApiKey) {
      alert("❌ Por favor, preencha todos os campos.");
      return;
    }
    alert("🚧 Integração com LMS em desenvolvimento. Em breve você poderá sincronizar dados automaticamente!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Laboratório de Dados</h2>
        <p className="text-muted-foreground mt-1">
          Importe dados via CSV ou conecte-se ao seu LMS
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* CSV Upload Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="size-5 text-primary" />
              <CardTitle>Importação via CSV</CardTitle>
            </div>
            <CardDescription>
              Faça upload de um arquivo CSV com os dados dos alunos
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Upload Area */}
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
              <div className="flex flex-col items-center gap-4">
                <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Upload className="size-8 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">
                    {file ? file.name : "Arraste um arquivo ou clique para selecionar"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Formato: CSV (máx. 10MB)
                  </p>
                </div>
                <Input
                  type="file"
                  accept=".csv"
                  onChange={handleFileChange}
                  className="max-w-xs"
                />
              </div>
            </div>

            {/* Upload Button */}
            <Button
              onClick={handleUpload}
              disabled={!file || uploading}
              className="w-full"
              size="lg"
            >
              {uploading ? "Processando..." : "Importar Dados"}
            </Button>

            {/* CSV Format Info */}
            <div className="bg-muted rounded-lg p-4 space-y-2">
              <p className="text-sm font-medium flex items-center gap-2">
                <AlertCircle className="size-4" />
                Formato esperado do CSV:
              </p>
              <code className="text-xs block bg-background p-2 rounded">
                matricula,nome,curso,frequencia,notas,engajamento
              </code>
              <p className="text-xs text-muted-foreground">
                Certifique-se de que seu arquivo contém essas colunas na primeira linha.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* LMS Integration Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Link2 className="size-5 text-primary" />
              <CardTitle>Integração com LMS</CardTitle>
            </div>
            <CardDescription>
              Conecte-se ao seu sistema de gestão de aprendizagem
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* LMS Platforms */}
            <div>
              <Label className="mb-3 block">Plataformas suportadas:</Label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: "Moodle", logo: "/lms-logos/moodle.png" },
                  { name: "Canvas", logo: "/lms-logos/canvas.png" },
                  { name: "Blackboard", logo: "/lms-logos/blackboard.png" },
                  { name: "Google Classroom", logo: "/lms-logos/google-classroom.png" },
                  { name: "Brightspace", logo: "/lms-logos/brightspace.png" },
                  { name: "Outro", logo: null },
                ].map((platform) => (
                  <button
                    key={platform.name}
                    className="p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-colors text-center"
                  >
                    <div className="size-16 mx-auto mb-2 rounded-full bg-white border border-border flex items-center justify-center overflow-hidden">
                      {platform.logo ? (
                        <img
                          src={platform.logo}
                          alt={platform.name}
                          className="w-full h-full object-contain p-2"
                        />
                      ) : (
                        <span className="text-lg font-bold text-muted-foreground">?</span>
                      )}
                    </div>
                    <p className="text-xs font-medium">{platform.name}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Connection Form */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="lms-url">URL do LMS</Label>
                <Input
                  id="lms-url"
                  placeholder="https://seu-lms.com"
                  value={lmsUrl}
                  onChange={(e) => setLmsUrl(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="api-key">Chave da API</Label>
                <Input
                  id="api-key"
                  type="password"
                  placeholder="••••••••••••••••"
                  value={lmsApiKey}
                  onChange={(e) => setLmsApiKey(e.target.value)}
                />
              </div>
            </div>

            {/* Connect Button */}
            <Button
              onClick={handleLmsConnect}
              variant="outline"
              className="w-full"
              size="lg"
            >
              <Link2 className="mr-2 size-4" />
              Conectar ao LMS
            </Button>

            {/* Status */}
            <div className="bg-muted rounded-lg p-4 space-y-2">
              <p className="text-sm font-medium flex items-center gap-2">
                <AlertCircle className="size-4 text-orange-500" />
                Status: Em desenvolvimento
              </p>
              <p className="text-xs text-muted-foreground">
                A integração com LMS estará disponível em breve. Você poderá sincronizar dados automaticamente sem precisar fazer upload manual.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Help Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Precisa de ajuda?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex gap-3">
              <CheckCircle2 className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Documentação</p>
                <p className="text-xs text-muted-foreground">
                  Consulte nosso guia completo de importação
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Modelo CSV</p>
                <p className="text-xs text-muted-foreground">
                  Baixe um arquivo de exemplo para referência
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Suporte</p>
                <p className="text-xs text-muted-foreground">
                  Entre em contato com nossa equipe
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
