import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Search, Trash2, CheckCircle, SprayCan, Leaf, Microscope } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { storage } from "@/lib/firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function DiseaseDetection() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const { currentUser } = useAuth();
  const { toast } = useToast();

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setAnalysisResult(null);
  };

  const analyzeImage = async () => {
    if (!selectedImage || !currentUser) {
      toast({
        title: "Authentication required",
        description: "Please login to analyze images",
        variant: "destructive",
      });
      return;
    }

    setAnalyzing(true);
    try {
      // Upload image to Firebase Storage
      const imageRef = ref(storage, `disease-analysis/${currentUser.uid}/${Date.now()}`);
      await uploadBytes(imageRef, selectedImage);
      const imageUrl = await getDownloadURL(imageRef);

      // Call disease detection API
      const response = await apiRequest("POST", "/api/disease-detection", {
        userId: currentUser.uid,
        imageUrl,
      });

      const result = await response.json();
      setAnalysisResult(result);

      toast({
        title: "Analysis complete",
        description: "Your crop image has been analyzed successfully",
      });
    } catch (error: any) {
      toast({
        title: "Analysis failed",
        description: error.message || "Failed to analyze image",
        variant: "destructive",
      });
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="disease-detection-page">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="page-title">
          Crop Disease Detection
        </h1>
        <p className="text-muted-foreground" data-testid="page-description">
          Upload a photo of your crop to identify diseases and get treatment recommendations
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <Card data-testid="upload-section">
          <CardHeader>
            <CardTitle>Upload Crop Image</CardTitle>
          </CardHeader>
          <CardContent>
            <div
              className="border-2 border-dashed border-border rounded-lg p-8 text-center"
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              data-testid="upload-area"
            >
              {!imagePreview ? (
                <div className="space-y-4">
                  <Upload className="text-4xl text-muted-foreground mx-auto" />
                  <div>
                    <p className="text-lg font-medium text-card-foreground">Drop your image here</p>
                    <p className="text-muted-foreground">or click to browse</p>
                  </div>
                  <Button
                    type="button"
                    onClick={() => document.getElementById("imageInput")?.click()}
                    data-testid="button-choose-file"
                  >
                    Choose File
                  </Button>
                  <input
                    type="file"
                    id="imageInput"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageSelect}
                    data-testid="input-image"
                  />
                </div>
              ) : (
                <div data-testid="image-preview">
                  <img
                    src={imagePreview}
                    alt="Selected crop"
                    className="max-w-full h-64 object-cover rounded-lg mx-auto"
                    data-testid="preview-image"
                  />
                  <Button
                    variant="destructive"
                    onClick={clearImage}
                    className="mt-4"
                    data-testid="button-remove-image"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Remove Image
                  </Button>
                </div>
              )}
            </div>

            <Button
              onClick={analyzeImage}
              disabled={!selectedImage || analyzing}
              className="w-full mt-6"
              data-testid="button-analyze"
            >
              <Search className="w-4 h-4 mr-2" />
              {analyzing ? "Analyzing..." : "Analyze Image"}
            </Button>
          </CardContent>
        </Card>

        {/* Results Section */}
        <Card data-testid="results-section">
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
          </CardHeader>
          <CardContent>
            {!analysisResult && !analyzing && (
              <div className="text-center py-12" data-testid="no-results">
                <Microscope className="text-4xl text-muted-foreground mb-4 mx-auto" />
                <p className="text-muted-foreground">Upload an image to see analysis results</p>
              </div>
            )}

            {analyzing && (
              <div className="text-center py-12" data-testid="loading-results">
                <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-muted-foreground">Analyzing your crop image...</p>
              </div>
            )}

            {analysisResult && (
              <div className="space-y-6" data-testid="analysis-results">
                {/* Disease Detection Result */}
                <div className="border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-card-foreground">Disease Detected</h3>
                    <span className="bg-primary/10 text-primary px-2 py-1 rounded text-sm" data-testid="confidence-score">
                      {analysisResult.confidence}% Confidence
                    </span>
                  </div>
                  <div className="space-y-2">
                    <p className="font-medium text-destructive" data-testid="disease-name">
                      {analysisResult.detectedDisease || "Disease analysis pending"}
                    </p>
                    <p className="text-sm text-muted-foreground" data-testid="disease-description">
                      {analysisResult.description || "Detailed analysis will be provided"}
                    </p>
                  </div>
                </div>

                {/* Treatment Recommendations */}
                {analysisResult.treatment && (
                  <div className="border border-border rounded-lg p-4" data-testid="treatment-section">
                    <h3 className="font-semibold text-card-foreground mb-3">Treatment Recommendations</h3>
                    <div className="space-y-3">
                      {analysisResult.treatment.map((treatment: any, index: number) => (
                        <div key={index} className="flex items-start space-x-3">
                          <CheckCircle className="text-primary mt-1 w-4 h-4" />
                          <div>
                            <p className="font-medium">{treatment.title}</p>
                            <p className="text-sm text-muted-foreground">{treatment.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Prevention Tips */}
                {analysisResult.prevention && (
                  <div className="bg-muted rounded-lg p-4" data-testid="prevention-section">
                    <h3 className="font-semibold text-card-foreground mb-3">Prevention Tips</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {analysisResult.prevention.map((tip: string, index: number) => (
                        <li key={index}>• {tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
