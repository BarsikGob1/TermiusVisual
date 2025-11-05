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
    <section id="contacts" className="py-16 sm:py-20 md:py-24 lg:py-28 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
            <span className="bg-gradient-cyan bg-clip-text text-transparent">
              Свяжитесь с нами
            </span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          {contacts.map((contact, index) => (
            <motion.div
              key={contact.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="bg-card/40 backdrop-blur-md border-border/50 hover-elevate transition-all duration-300 h-full">
                <CardContent className="p-6 sm:p-8 text-center space-y-5 sm:space-y-6">
                  <div className="flex justify-center">
                    <div className="p-3 sm:p-4 rounded-full bg-primary/10">
                      <FaTelegram className="w-10 h-10 sm:w-12 sm:h-12 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold" data-testid={`text-contact-${contact.testId}`}>
                    {contact.title}
                  </h3>
                  <Button
                    variant="neon"
                    size="lg"
                    className="font-semibold w-full sm:w-auto"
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
