import { useState } from "react";
import { Upload, Flame, Camera, Shield, Leaf, ArrowRight, UploadCloud, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { predictionsFrom, type Prediction } from "@/lib/predictions";
import { ImagePreview } from "@/components/ImagePreview";
import { DetectionResults } from "@/components/DetectionResults";
import { TrainingDatasetInfo } from "@/components/TrainingDatasetInfo";
import { Navigation } from "@/components/Navigation";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { FeatureCard } from "@/components/FeatureCard";

const ROBOFLOW_API_KEY = import.meta.env.VITE_ROBOFLOW_API_KEY as string | undefined;
const ROBOFLOW_MODEL =
  (import.meta.env.VITE_ROBOFLOW_MODEL as string | undefined) ?? "fire-detection-g9ebb/8";

const Index = () => {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [detectionResult, setDetectionResult] = useState<{ predictions: Prediction[] } | null>(null);
  const { toast } = useToast();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file && !isLoading) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          variant: "destructive",
          title: "File too large",
          description: "Please upload an image smaller than 5MB",
        });
        return;
      }

      if (!["image/jpeg", "image/png"].includes(file.type)) {
        toast({
          variant: "destructive",
          title: "Invalid file type",
          description: "Please upload an image file (JPG, PNG)",
        });
        return;
      }

      setDetectionResult(null);
      setPreview(null);
      setImage(null);
      setIsLoading(true);
      const reader = new FileReader();
      const fail = () => {
        setIsLoading(false);
        toast({variant:"destructive", title:"Could not open this image"});
      };
      reader.onerror = fail;
      reader.onload = () => {
        const decoded = new Image();
        decoded.onerror = fail;
        decoded.onload = () => {
          setImage(file);
          setPreview(decoded.src);
          setIsLoading(false);
        };
        decoded.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!image || !preview || isLoading) return;
    if (!ROBOFLOW_API_KEY) {
      toast({title: "Preview only", description: "Set VITE_ROBOFLOW_API_KEY locally and restart the development server to analyze an image."});
      return;
    }
    setIsLoading(true);
    setDetectionResult(null);
    try {
      const base64Image = preview.split(",")[1];
      const response = await fetch(
        `https://detect.roboflow.com/${ROBOFLOW_MODEL}?api_key=${ROBOFLOW_API_KEY}`,
        {
          method: "POST",
          signal: AbortSignal.timeout(30000),
          body: base64Image,
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = { predictions: predictionsFrom(await response.json()) };
      setDetectionResult(result);

      toast({
        title: "Detection Complete",
        description: `Found ${result.predictions?.length || 0} potential fire instances`,
      });
    } catch {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to process image. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setPreview(null);
    setDetectionResult(null);
  };

  const features = [
    {
      icon: Camera,
      title: "Image preview",
      description: "Check the selected file locally before sending it.",
      iconColor: "text-purple-500",
      bgColor: "bg-purple-500/10"
    },
    {
      icon: Shield,
      title: "Hosted inference",
      description: "Analyze Image sends the photo to Roboflow for YOLOv8 inference.",
      iconColor: "text-blue-500",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: Leaf,
      title: "Review predictions",
      description: "Compare each highlighted region with the class and confidence below it.",
      iconColor: "text-green-500",
      bgColor: "bg-green-500/10"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      <Navigation />
      <div className="container mx-auto px-4 pt-20 pb-32">
        {/* Hero Section */}
        <div className="text-center space-y-6 animate-fade-up">
          <div className="inline-block p-4 bg-purple-500/10 rounded-full mb-4">
            <Flame className="w-12 h-12 text-purple-500" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white max-w-4xl mx-auto leading-tight">
            Fire detection with YOLOv8
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            Preview a photo locally. Analyze Image sends it to Roboflow. Use only images you have permission to share.
          </p>
        </div>

        {/* Main Content */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Upload Card */}
          <Card className="p-6 md:p-8 bg-white/5 backdrop-blur-lg border-slate-700 transition-transform hover:scale-[1.02]">
            <div className="space-y-6">
              <div className="flex items-center justify-center w-full">
                <label
                  htmlFor="image-upload"
                  className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-slate-600 rounded-lg cursor-pointer focus-within:ring-2 focus-within:ring-white hover:border-purple-500 transition-colors bg-slate-800/50"
                >
                  <ImagePreview
                    preview={preview}
                    predictions={detectionResult?.predictions ?? null}
                  />
                  <input
                    id="image-upload"
                    type="file"
                    className="sr-only"
                    aria-label="Choose an image"
                    disabled={isLoading}
                    accept="image/png,image/jpeg"
                    onChange={handleImageUpload}
                  />
                </label>
              </div>

              <div className="flex gap-4 flex-col sm:flex-row">
                <Button
                  onClick={handleSubmit}
                  disabled={!image || isLoading}
                  className="flex-1 bg-purple-500 hover:bg-purple-600 text-white transition-colors"
                >
                  {isLoading ? (
                    <>
                      <LoadingSpinner />
                      <span className="ml-2">Processing...</span>
                    </>
                  ) : (
                    <>
                      <UploadCloud className="mr-2 h-4 w-4" />
                      Analyze Image
                    </>
                  )}
                </Button>
                {(preview || detectionResult) && (
                  <Button
                    disabled={isLoading}
                    onClick={handleReset}
                    variant="outline"
                    className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700 transition-colors"
                  >
                    Upload Another Image
                  </Button>
                )}
              </div>

              <DetectionResults predictions={detectionResult?.predictions ?? null} />
            </div>
          </Card>

          <div className="space-y-8">
            <TrainingDatasetInfo />

          </div>
        </div>

        {/* Features Section */}
        <div id="how-it-works" className="mt-20 scroll-mt-20">
          <h2 className="text-3xl font-bold text-white text-center mb-12">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <FAQ />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Index;
