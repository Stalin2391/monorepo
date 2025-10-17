import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Card,
  Code,
  Container,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { IconBookmark, IconHeart, IconStar } from "@tabler/icons-react";
import { useTheme } from "../ThemeProvider";
import { ThemeSwitcher } from "../components/ThemeSwitcher";

export function ThemeDemo() {
  const { currentTheme } = useTheme();

  const sampleComponents = [
    {
      title: "Buttons",
      component: (
        <Group>
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="light">Light</Button>
          <Button variant="subtle">Subtle</Button>
        </Group>
      ),
    },
    {
      title: "Action Icons",
      component: (
        <Group>
          <ActionIcon variant="filled" aria-label="Heart">
            <IconHeart size={16} />
          </ActionIcon>
          <ActionIcon variant="outline" aria-label="Star">
            <IconStar size={16} />
          </ActionIcon>
          <ActionIcon variant="light" aria-label="Bookmark">
            <IconBookmark size={16} />
          </ActionIcon>
        </Group>
      ),
    },
    {
      title: "Badges",
      component: (
        <Group>
          <Badge>Default</Badge>
          <Badge color="red">Error</Badge>
          <Badge color="green">Success</Badge>
          <Badge color="blue">Info</Badge>
          <Badge color="orange">Warning</Badge>
        </Group>
      ),
    },
  ];

  return (
    <Container size="lg" py="xl">
      <Stack gap="xl">
        <Group justify="space-between" align="center">
          <div>
            <Title order={1}>CoreHub Theme System Demo</Title>
            <Text c="dimmed" mt="sm">
              Experience the power of our customizable theme system with light, dark, and CoreHub
              Blue variants.
            </Text>
          </div>
          <Paper p="md" withBorder>
            <Stack gap="sm" align="center">
              <Text size="sm" fw={500}>
                Switch Theme
              </Text>
              <Group gap="xs">
                <ThemeSwitcher variant="button" size="xs" />
              </Group>
            </Stack>
          </Paper>
        </Group>

        <Paper p="xl" withBorder>
          <Stack gap="lg">
            <Group justify="space-between">
              <Title order={2}>Current Theme</Title>
              <Badge size="lg" variant="light">
                {currentTheme.charAt(0).toUpperCase() + currentTheme.slice(1)}
              </Badge>
            </Group>

            <Text>
              The current active theme is <Code>{currentTheme}</Code>. All components automatically
              adapt to the selected theme, providing a consistent user experience across the
              application.
            </Text>
          </Stack>
        </Paper>

        <Title order={2}>Component Showcase</Title>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
          {sampleComponents.map((item) => (
            <Card key={item.title} shadow="sm" padding="lg" withBorder>
              <Stack gap="md">
                <Title order={4}>{item.title}</Title>
                <Box>{item.component}</Box>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>

        <Paper p="xl" withBorder>
          <Stack gap="md">
            <Title order={3}>Theme Features</Title>
            <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
              <div>
                <Title order={5} mb="xs">
                  🎨 Light Theme
                </Title>
                <Text size="sm" c="dimmed">
                  Clean, bright interface perfect for daytime work. Features high contrast and
                  excellent readability with the CoreHub blue accent color.
                </Text>
              </div>
              <div>
                <Title order={5} mb="xs">
                  🌙 Dark Theme
                </Title>
                <Text size="sm" c="dimmed">
                  Easy on the eyes for low-light environments. Reduces eye strain during extended
                  use while maintaining the CoreHub brand identity.
                </Text>
              </div>
              <div>
                <Title order={5} mb="xs">
                  💙 CoreHub Blue Theme
                </Title>
                <Text size="sm" c="dimmed">
                  Brand-focused theme highlighting the signature CoreHub blue throughout the
                  interface. Perfect for brand-conscious presentations.
                </Text>
              </div>
              <div>
                <Title order={5} mb="xs">
                  💾 Persistent Storage
                </Title>
                <Text size="sm" c="dimmed">
                  Your theme preference is automatically saved and restored across sessions using
                  localStorage for a seamless experience.
                </Text>
              </div>
            </SimpleGrid>
          </Stack>
        </Paper>
      </Stack>
    </Container>
  );
}

export default ThemeDemo;
