import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { FaTelegram } from "react-icons/fa";

const contacts = [
  {
    title: "Поддержка",
    url: "https://t.me/armt_robot",
    testId: "support",
  },
  {
    title: "Канал",
    url: "https://t.me/armt_vpn",
    testId: "channel",
  },
];

export default function Contacts() {
  const openLink = (url: string) => {
    window.open(url, "_blank");
  };

  return (
    <section id="contacts" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-cyan bg-clip-text text-transparent">
              Свяжитесь с нами
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {contacts.map((contact, index) => (
            <motion.div
              key={contact.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="bg-card/40 backdrop-blur-md border-border/50 hover-elevate transition-all duration-300">
                <CardContent className="p-8 text-center space-y-6">
                  <div className="flex justify-center">
                    <div className="p-4 rounded-full bg-primary/10">
                      <FaTelegram className="w-12 h-12 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold" data-testid={`text-contact-${contact.testId}`}>
                    {contact.title}
                  </h3>
                  <Button
                    variant="neon"
                    size="lg"
                    className="font-semibold"
                    onClick={() => openLink(contact.url)}
                    data-testid={`button-${contact.testId}`}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Открыть
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
