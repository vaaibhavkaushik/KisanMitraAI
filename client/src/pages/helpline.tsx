import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Shield, Landmark, Sprout, Info } from "lucide-react";

export default function Helpline() {
  const callNumber = (number: string) => {
    if (navigator.userAgent.match(/(iPhone|Android)/)) {
      window.location.href = `tel:${number}`;
    } else {
      // For desktop, show alert or copy to clipboard
      navigator.clipboard.writeText(number);
      alert(`Number ${number} copied to clipboard`);
    }
  };

  const emergencyNumbers = [
    { title: "Police Emergency", description: "24/7 Emergency Response", number: "100" },
    { title: "Fire Emergency", description: "Fire & Rescue Services", number: "101" },
    { title: "Medical Emergency", description: "Ambulance Services", number: "108" },
  ];

  const governmentNumbers = [
    { title: "PM Helpline", description: "Prime Minister's Office", number: "1800-11-7800" },
    { title: "CM Helpline (Punjab)", description: "Chief Minister's Office", number: "1800-180-1919" },
    { title: "Women Helpline", description: "24/7 Women Safety", number: "1091" },
  ];

  const agriculturalNumbers = [
    { title: "Kisan Call Center", description: "Farming Guidance & Support", number: "1800-180-1551" },
    { title: "Mandi Information", description: "Market Prices & Info", number: "1800-270-0224" },
    { title: "Weather Helpline", description: "Weather Alerts & Info", number: "1800-180-1555" },
    { title: "Crop Insurance", description: "Insurance Claims Support", number: "1800-200-7710" },
  ];

  const localPolice = [
    { title: "Ludhiana Police Station", description: "Civil Lines, Ludhiana", number: "0161-2401100" },
    { title: "Amritsar Police Station", description: "Mall Road, Amritsar", number: "0183-2502424" },
  ];

  const HelplineCard = ({ 
    title, 
    items, 
    icon: Icon, 
    iconColor 
  }: { 
    title: string; 
    items: Array<{title: string; description: string; number: string}>; 
    icon: any; 
    iconColor: string;
  }) => (
    <Card data-testid={`helpline-section-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Icon className={`${iconColor} mr-3`} />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {items.map((item, index) => (
            <div key={index} className="flex justify-between items-center p-3 bg-muted rounded-lg" data-testid={`helpline-item-${index}`}>
              <div>
                <div className="font-medium text-card-foreground">{item.title}</div>
                <div className="text-sm text-muted-foreground">{item.description}</div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-foreground" data-testid={`number-${index}`}>
                  {item.number}
                </span>
                <Button
                  onClick={() => callNumber(item.number.replace(/-/g, ''))}
                  className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700"
                  size="sm"
                  data-testid={`button-call-${index}`}
                >
                  <Phone className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="helpline-page">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="page-title">
          Emergency Helpline Numbers
        </h1>
        <p className="text-muted-foreground" data-testid="page-description">
          Quick access to important contact numbers for farmers
        </p>
      </div>

      {/* Emergency Numbers Grid */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <HelplineCard
          title="National Emergency Numbers"
          items={emergencyNumbers}
          icon={Phone}
          iconColor="text-red-600"
        />

        <HelplineCard
          title="Government Helplines"
          items={governmentNumbers}
          icon={Landmark}
          iconColor="text-blue-600"
        />
      </div>

      {/* Agricultural Helplines */}
      <div className="mb-8">
        <Card data-testid="agricultural-helplines">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Sprout className="text-primary mr-3" />
              Agricultural Support Helplines
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {agriculturalNumbers.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-muted rounded-lg" data-testid={`agricultural-item-${index}`}>
                  <div>
                    <div className="font-medium text-card-foreground">{item.title}</div>
                    <div className="text-sm text-muted-foreground">{item.description}</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-foreground">{item.number}</span>
                    <Button
                      onClick={() => callNumber(item.number.replace(/-/g, ''))}
                      className="bg-primary text-primary-foreground p-2 rounded-full hover:bg-primary/90"
                      size="sm"
                      data-testid={`button-call-agricultural-${index}`}
                    >
                      <Phone className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Local Police Stations */}
      <div className="mb-8">
        <HelplineCard
          title="Local Police Stations"
          items={localPolice}
          icon={Shield}
          iconColor="text-blue-600"
        />
      </div>

      {/* Important Note */}
      <Card className="bg-yellow-50 border-yellow-200" data-testid="important-note">
        <CardContent className="p-4">
          <div className="flex items-start">
            <Info className="text-yellow-600 mr-3 mt-1 w-5 h-5" />
            <div>
              <p className="text-sm font-medium text-yellow-800">Important Note</p>
              <p className="text-sm text-yellow-700">
                In case of emergency, dial 100 for immediate police assistance. Local numbers are for non-emergency inquiries.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
