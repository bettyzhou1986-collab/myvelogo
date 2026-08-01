import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Hr,
} from "@react-email/components";

interface ConsultationRequestEmailProps {
  name: string;
  email: string;
  category?: string;
  painPoint?: string;
  details?: string;
}

export default function ConsultationRequestEmail({
  name,
  email,
  category,
  painPoint,
  details,
}: ConsultationRequestEmailProps) {
  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>New consultation request from {name}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>New Consultation Request</Heading>
          <Text style={paragraph}>
            You received a new consultation request from the MyVeloGo website.
          </Text>

          <Section style={section}>
            <Text style={label}>Name</Text>
            <Text style={value}>{name}</Text>

            <Text style={label}>Email</Text>
            <Text style={value}>{email}</Text>

            {category && (
              <>
                <Text style={label}>Product Category</Text>
                <Text style={value}>{category}</Text>
              </>
            )}

            {painPoint && (
              <>
                <Text style={label}>Biggest Pain Point</Text>
                <Text style={value}>{painPoint}</Text>
              </>
            )}

            {details && (
              <>
                <Text style={label}>Project Details</Text>
                <Text style={value}>{details}</Text>
              </>
            )}
          </Section>

          <Hr style={hr} />

          <Text style={footer}>
            Sent from the MyVeloGo consultation form.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#ffffff",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  padding: "20px 0",
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "24px",
  maxWidth: "600px",
};

const heading = {
  color: "#1e293b",
  fontSize: "24px",
  fontWeight: "700",
  margin: "0 0 24px",
};

const paragraph = {
  color: "#475569",
  fontSize: "16px",
  lineHeight: "24px",
  margin: "0 0 24px",
};

const section = {
  backgroundColor: "#f8fafc",
  borderRadius: "8px",
  padding: "20px",
};

const label = {
  color: "#64748b",
  fontSize: "12px",
  fontWeight: "700",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  margin: "16px 0 4px",
} as const;

const value = {
  color: "#1e293b",
  fontSize: "16px",
  lineHeight: "24px",
  margin: "0 0 12px",
};

const hr = {
  borderColor: "#e2e8f0",
  margin: "32px 0",
};

const footer = {
  color: "#94a3b8",
  fontSize: "14px",
  margin: "0",
};
