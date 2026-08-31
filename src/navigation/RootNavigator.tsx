import React, {useEffect, useState} from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {WebView} from 'react-native-webview';
import {appImages} from '../assets';
import {Screen} from '../components/Screen';
import {
  AppButton,
  Card,
  Field,
  HeroImage,
  InfoChip,
  SelectField,
  TitleBlock,
} from '../components/UI';
import {craftProjects} from '../data/craftData';
import {useAppContext} from '../store/AppContext';
import {radius, colors, spacing} from '../theme';
import {CraftProject, ShoppingList} from '../types';
import {
  formatCurrency,
  formatMinutes,
  formatPercent,
  formatTimer,
  parseLocalizedNumber,
} from '../utils/format';

type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Main: undefined;
};

type ProjectsStackParamList = {
  ProjectLibrary: undefined;
  ProjectDetail: {projectId: string};
};

type ShoppingStackParamList = {
  ShoppingLists: undefined;
  ShoppingDetail: {listId: string};
  ShoppingCreate: undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();
const ProjectsStack = createNativeStackNavigator<ProjectsStackParamList>();
const ShoppingStack = createNativeStackNavigator<ShoppingStackParamList>();

const spinnerHtml = `
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      body {
        margin: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100vw;
        height: 100vh;
        background: transparent;
        overflow: hidden;
      }
      .spinner {
        --size: 30px;
        --first-block-clr: #005bba;
        --second-block-clr: #fed500;
        width: 100px;
        height: 100px;
        position: relative;
        animation: spin 2s linear infinite;
      }
      .spinner::after,
      .spinner::before {
        box-sizing: border-box;
        position: absolute;
        content: "";
        width: var(--size);
        height: var(--size);
        top: 50%;
        left: 50%;
        background: var(--first-block-clr);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        animation: orbit 2s linear infinite, up 2s infinite;
      }
      .spinner::after {
        background: var(--second-block-clr);
        animation: orbit 2s linear infinite, down 2s infinite;
      }
      @keyframes orbit {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      @keyframes down {
        0%,100% { transform: none; }
        25% { transform: translateX(100%); }
        50% { transform: translateX(100%) translateY(100%); filter: blur(10px); }
        75% { transform: translateY(100%); }
      }
      @keyframes up {
        0%,100% { transform: none; }
        25% { transform: translateX(-100%); }
        50% { transform: translateX(-100%) translateY(-100%); filter: blur(10px); }
        75% { transform: translateY(-100%); }
      }
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    </style>
  </head>
  <body>
    <div class="spinner"></div>
  </body>
</html>
`;

const onboardingSlides = [
  {
    id: '1',
    tagline: 'HANDMADE BUSINESS UTILITY',
    title: 'Maker Nest',
    image: appImages.onboardingCreate,
    heading: 'Create Something by Hand',
    description:
      'Explore 12 practical handmade projects with materials, estimated costs, completion times, and clear step-by-step instructions.',
  },
  {
    id: '2',
    tagline: 'HANDMADE BUSINESS UTILITY',
    title: 'Maker Nest',
    image: appImages.onboardingTrack,
    heading: 'Track Every Working Minute',
    description:
      'Use the work timer or add time manually to understand how long each handmade product really takes to create.',
  },
  {
    id: '3',
    tagline: 'HANDMADE BUSINESS UTILITY',
    title: 'Maker Nest',
    image: appImages.onboardingProfit,
    heading: 'Know Your Real Profit',
    description:
      'Calculate material, packaging, and labor costs, then compare your selling price, net profit, and margin.',
  },
  {
    id: '4',
    tagline: 'HANDMADE BUSINESS UTILITY',
    title: 'Maker Nest',
    image: appImages.onboardingWorkshop,
    heading: 'Keep Your Workshop Ready',
    description:
      'Prepare shopping lists, monitor material supplies, and set profitable retail, wholesale, and promotional prices.',
  },
];

function useResponsiveLayout() {
  const {width} = useWindowDimensions();
  const isTablet = width >= 768;
  const isLargeTablet = width >= 1024;

  return {
    isTablet,
    contentWidth: isLargeTablet ? 980 : isTablet ? 760 : width - 40,
    columns: isTablet ? 2 : 1,
  };
}

function toRows<T>(items: T[], columns: number) {
  const rows: T[][] = [];

  for (let index = 0; index < items.length; index += columns) {
    rows.push(items.slice(index, index + columns));
  }

  return rows;
}

function buildRecentDateOptions(days: number) {
  return Array.from({length: days}, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - index);

    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  });
}

function SplashScreen({navigation}: {navigation: any}) {
  const {isTablet} = useResponsiveLayout();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.splashContainer}>
      <Image source={appImages.splash} style={styles.splashImage} resizeMode="cover" />
      <View style={styles.splashOverlay} pointerEvents="none" />
      <View style={styles.webViewWrap}>
        <WebView
          source={{html: spinnerHtml}}
          style={[styles.webView, isTablet && styles.webViewTablet]}
          containerStyle={styles.webViewContainer}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          originWhitelist={['*']}
          androidLayerType="hardware"
          nestedScrollEnabled={false}
        />
      </View>
    </View>
  );
}

function OnboardingScreen({navigation}: {navigation: any}) {
  const [index, setIndex] = useState(0);
  const slide = onboardingSlides[index];
  const {isTablet, contentWidth} = useResponsiveLayout();

  return (
    <Screen bottomInset={36}>
      <View style={[styles.centeredContent, styles.onboardingScreenContent, {maxWidth: contentWidth}]}>
        {isTablet ? (
          <View style={[styles.onboardingWrap, styles.onboardingWrapTablet]}>
            <View style={[styles.onboardingTopSection, styles.onboardingTopSectionTablet]}>
              <View style={[styles.onboardingCopy, styles.onboardingCopyTablet]}>
                <Text style={styles.tagline}>{slide.tagline}</Text>
                <Text style={[styles.onboardingTitle, styles.onboardingTitleTablet]}>
                  {slide.title}
                </Text>
                <View style={styles.onboardingTextWrap}>
                  <Text style={[styles.onboardingHeading, styles.onboardingHeadingTablet]}>
                    {slide.heading}
                  </Text>
                  <Text
                    style={[
                      styles.onboardingDescription,
                      styles.onboardingDescriptionTablet,
                    ]}>
                    {slide.description}
                  </Text>
                </View>
              </View>
              <View style={[styles.onboardingVisual, styles.onboardingVisualTablet]}>
                <Image
                  source={slide.image}
                  style={[styles.onboardingImage, styles.onboardingImageTablet]}
                  resizeMode="cover"
                />
                <View style={styles.onboardingFade} />
              </View>
            </View>
            <View style={[styles.onboardingButtonWrap, styles.onboardingButtonWrapTablet]}>
              <AppButton
                title={index === onboardingSlides.length - 1 ? 'Get Started' : 'Next'}
                style={styles.onboardingPrimaryButton}
                textStyle={styles.onboardingPrimaryButtonText}
                onPress={() => {
                  if (index === onboardingSlides.length - 1) {
                    navigation.replace('Main');
                    return;
                  }

                  setIndex(current => current + 1);
                }}
              />
            </View>
          </View>
        ) : (
          <View style={styles.onboardingPhoneWrap}>
            <Text style={styles.tagline}>{slide.tagline}</Text>
            <Text style={styles.onboardingTitle}>{slide.title}</Text>
            <View style={styles.onboardingPhoneCard}>
              <Image source={slide.image} style={styles.onboardingPhoneImage} resizeMode="cover" />
            </View>
            <View style={styles.onboardingPhoneTextWrap}>
              <Text style={styles.onboardingHeading}>{slide.heading}</Text>
              <Text style={styles.onboardingDescription}>{slide.description}</Text>
            </View>
            <View style={styles.onboardingPhoneButton}>
              <AppButton
                title={index === onboardingSlides.length - 1 ? 'Get Started' : 'Next'}
                style={styles.onboardingPrimaryButton}
                textStyle={styles.onboardingPrimaryButtonText}
                onPress={() => {
                  if (index === onboardingSlides.length - 1) {
                    navigation.replace('Main');
                    return;
                  }

                  setIndex(current => current + 1);
                }}
              />
            </View>
          </View>
        )}
      </View>
    </Screen>
  );
}

function ProjectLibraryScreen({navigation}: {navigation: any}) {
  const {contentWidth, columns, isTablet} = useResponsiveLayout();
  const rows = toRows(craftProjects, columns);

  return (
    <Screen scrollable>
      <View style={[styles.centeredContent, {maxWidth: contentWidth}]}>
        <TitleBlock
          title="Craft Project Library"
          subtitle="Follow a practical guide and create a handmade product step by step."
        />
        <View style={styles.stack}>
          {rows.map((row, rowIndex) => (
            <View
              key={`project-row-${rowIndex}`}
              style={[styles.gridRow, !isTablet && styles.gridRowSingle]}>
              {row.map(project => (
                <View key={project.id} style={styles.gridItem}>
                  <Card>
                    <HeroImage source={project.image} />
                    <Text style={styles.cardTitle}>{project.title}</Text>
                    <View style={styles.inlineRow}>
                      <InfoChip label={project.time} />
                      <InfoChip label={project.difficulty} />
                      <InfoChip label={formatCurrency(project.estimatedCost)} />
                    </View>
                    <View style={styles.spacer12} />
                    <AppButton
                      title="View Guide"
                      onPress={() =>
                        navigation.navigate('ProjectDetail', {projectId: project.id})
                      }
                    />
                  </Card>
                </View>
              ))}
              {isTablet && row.length === 1 ? <View style={styles.gridItem} /> : null}
            </View>
          ))}
        </View>
      </View>
    </Screen>
  );
}

function ProjectDetailScreen({route, navigation}: {route: any; navigation: any}) {
  const {contentWidth, isTablet} = useResponsiveLayout();
  const project = craftProjects.find(item => item.id === route.params.projectId) as CraftProject;

  return (
    <Screen scrollable>
      <View style={[styles.centeredContent, {maxWidth: contentWidth}]}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>
        <TitleBlock title={project.title} subtitle="" />
        <View style={[styles.detailLayout, isTablet && styles.detailLayoutTablet]}>
          <View style={styles.detailColumn}>
            <HeroImage source={project.image} />
            <View style={styles.inlineRow}>
              <InfoChip label={project.time} />
              <InfoChip label={project.difficulty} />
              <InfoChip label={formatCurrency(project.estimatedCost)} />
            </View>
          </View>
          <View style={styles.detailColumn}>
            <Card>
              <View style={styles.stack}>
                {project.steps.map((step, index) => (
                  <Text key={step} style={styles.bodyText}>
                    {index + 1}. {step}
                  </Text>
                ))}
              </View>
            </Card>
          </View>
        </View>
        <View style={styles.spacer16} />
        <Card>
          <Text style={styles.sectionLabel}>MATERIALS</Text>
          <View style={styles.stack}>
            {project.materials.map(item => (
              <View key={item.id} style={styles.listRow}>
                <Text style={styles.bodyText}>{item.name}</Text>
                <Text style={styles.dimText}>{item.quantity}</Text>
              </View>
            ))}
          </View>
        </Card>
      </View>
    </Screen>
  );
}

function TimerScreen() {
  const {timerHistory, updateTimerHistory, addTimerEntry, deleteTimerEntry} = useAppContext();
  const {contentWidth, isTablet} = useResponsiveLayout();
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timerMode, setTimerMode] = useState<'start' | 'pause' | 'finish'>('pause');
  const [activeTimerId, setActiveTimerId] = useState<string | null>(null);
  const [showManual, setShowManual] = useState(false);
  const [hoursInput, setHoursInput] = useState('');
  const [minutesInput, setMinutesInput] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editHours, setEditHours] = useState('');
  const [editMinutes, setEditMinutes] = useState('');
  const [editDate, setEditDate] = useState('');
  const [pickerState, setPickerState] = useState<
    null | 'hours' | 'minutes' | 'date' | 'editHours' | 'editMinutes' | 'editDate'
  >(null);

  const todayLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const dateOptions = Array.from(
    new Set([...buildRecentDateOptions(30), ...timerHistory.map(item => item.date), todayLabel]),
  );
  const hourOptions = Array.from({length: 13}, (_, index) => String(index));
  const minuteOptions = Array.from({length: 12}, (_, index) => String(index * 5).padStart(2, '0'));

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const interval = setInterval(() => {
      setSeconds(current => {
        if (current <= 1) {
          setIsRunning(false);
          setTimerMode('finish');
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const saveManualTime = () => {
    const totalMinutes =
      (parseLocalizedNumber(hoursInput) || 0) * 60 +
      (parseLocalizedNumber(minutesInput) || 0);

    if (totalMinutes <= 0) {
      return;
    }

    const targetDate = selectedDate || todayLabel;
    addTimerEntry(Math.round(totalMinutes), targetDate);
    setHoursInput('');
    setMinutesInput('');
    setSelectedDate('');
    setShowManual(false);
  };

  const finishTimer = () => {
    if (activeTimerId) {
      const activeEntry = timerHistory.find(item => item.id === activeTimerId);
      if (activeEntry) {
        setSeconds(activeEntry.minutes * 60);
      } else {
        setSeconds(0);
      }
    } else {
      setSeconds(0);
    }

    setIsRunning(false);
    setTimerMode('finish');
  };

  return (
    <Screen scrollable>
      <View style={[styles.centeredContent, {maxWidth: contentWidth}]}>
        <TitleBlock
          title="Craft Work Timer"
          subtitle="Track how much time you spend creating handmade products."
        />
        <View style={[styles.twoColumnLayout, isTablet && styles.twoColumnLayoutTablet]}>
          <View style={styles.flexSection}>
            <Text style={[styles.timerValue, isTablet && styles.timerValueTablet]}>
              {formatTimer(seconds)}
            </Text>
            <View style={[styles.timerActions, isTablet && styles.timerActionsTablet]}>
              <View style={styles.timerActionItem}>
                <AppButton
                  title="Start"
                  onPress={() => {
                    setIsRunning(true);
                    setTimerMode('start');
                  }}
                  active={timerMode === 'start'}
                />
              </View>
              <View style={styles.timerActionItem}>
                <AppButton
                  title="Pause"
                  onPress={() => {
                    setIsRunning(false);
                    setTimerMode('pause');
                  }}
                  variant="secondary"
                  active={timerMode === 'pause'}
                />
              </View>
              <View style={styles.timerActionItem}>
                <AppButton
                  title="Finish"
                  onPress={finishTimer}
                  variant="outline"
                  active={timerMode === 'finish'}
                />
              </View>
            </View>
            <View style={styles.spacer16} />
            <AppButton title="Add Work Time" onPress={() => setShowManual(true)} />
          </View>
          <View style={styles.flexSection}>
            <Text style={styles.sectionHeader}>Previous Days</Text>
            {!timerHistory.length ? (
              <Card>
                <Text style={styles.dimText}>
                  No saved time yet. Add work time or finish the timer to create your first entry.
                </Text>
              </Card>
            ) : (
              <View style={styles.stack}>
                {timerHistory.map(item => (
                  <Pressable
                    key={item.id}
                    onPress={() => {
                      setActiveTimerId(item.id);
                      setSeconds(item.minutes * 60);
                      setIsRunning(false);
                      setTimerMode('pause');
                    }}>
                    <View
                      style={[
                        styles.timerEntryCard,
                        activeTimerId === item.id && styles.timerEntryCardActive,
                      ]}>
                  <View style={styles.listRow}>
                    <View style={styles.grow}>
                      <Text style={styles.cardTitleSmall}>{item.date}</Text>
                      <Text style={styles.dimText}>{formatMinutes(item.minutes)}</Text>
                    </View>
                  </View>
                    <View style={styles.spacer12} />
                    <View style={styles.entryActions}>
                      <Pressable
                        onPress={() => {
                          setEditingId(item.id);
                          setEditHours(String(Math.floor(item.minutes / 60)));
                          setEditMinutes(String(item.minutes % 60));
                          setEditDate(item.date);
                        }}
                        style={styles.smallAction}>
                        <Text style={styles.smallActionText}>Edit</Text>
                      </Pressable>
                      <Pressable
                        onPress={() => {
                          if (activeTimerId === item.id) {
                            setActiveTimerId(null);
                            setSeconds(0);
                            setIsRunning(false);
                            setTimerMode('pause');
                          }
                          deleteTimerEntry(item.id);
                        }}
                        style={[styles.smallAction, styles.deleteAction]}>
                        <Text style={[styles.smallActionText, styles.deleteActionText]}>Delete</Text>
                      </Pressable>
                    </View>
                    </View>
                  </Pressable>
                ))}
              </View>
            )}
          </View>
        </View>
      </View>
      {showManual ? (
        <OverlayCard title="Add Work Time" onClose={() => setShowManual(false)} wide={isTablet}>
          <View style={styles.stack}>
            <SelectField
              label="Date"
              value={selectedDate}
              placeholder={dateOptions[dateOptions.length - 1]}
              onPress={() => setPickerState('date')}
            />
            <SelectField
              label="Hours"
              value={hoursInput}
              placeholder="0"
              onPress={() => setPickerState('hours')}
            />
            <SelectField
              label="Minutes"
              value={minutesInput}
              placeholder="00"
              onPress={() => setPickerState('minutes')}
            />
            <AppButton title="Save Time" onPress={saveManualTime} />
            <AppButton
              title="Cancel"
              onPress={() => setShowManual(false)}
              variant="secondary"
            />
          </View>
        </OverlayCard>
      ) : null}
      {editingId ? (
        <OverlayCard title="Edit Day Time" onClose={() => setEditingId(null)} wide={isTablet}>
          <View style={styles.stack}>
            <SelectField
              label="Date"
              value={editDate}
              onPress={() => setPickerState('editDate')}
            />
            <SelectField
              label="Hours"
              value={editHours}
              onPress={() => setPickerState('editHours')}
            />
            <SelectField
              label="Minutes"
              value={editMinutes}
              onPress={() => setPickerState('editMinutes')}
            />
            <AppButton
              title="Save Time"
              onPress={() => {
                const minutes = (Number(editHours) || 0) * 60 + (Number(editMinutes) || 0);
                updateTimerHistory(editingId, minutes, editDate);
                setEditingId(null);
              }}
            />
            <AppButton title="Cancel" onPress={() => setEditingId(null)} variant="secondary" />
          </View>
        </OverlayCard>
      ) : null}
      {pickerState ? (
        <OptionPicker
          title={
            pickerState === 'hours' || pickerState === 'editHours'
              ? 'Select Hours'
              : pickerState === 'minutes' || pickerState === 'editMinutes'
                ? 'Select Minutes'
                : 'Select Date'
          }
          options={
            pickerState === 'hours' || pickerState === 'editHours'
              ? hourOptions
              : pickerState === 'minutes' || pickerState === 'editMinutes'
                ? minuteOptions
                : dateOptions
          }
          onClose={() => setPickerState(null)}
          onSelect={value => {
            if (pickerState === 'hours') {
              setHoursInput(value);
            } else if (pickerState === 'minutes') {
              setMinutesInput(value);
            } else if (pickerState === 'date') {
              setSelectedDate(value);
            } else if (pickerState === 'editHours') {
              setEditHours(value);
            } else if (pickerState === 'editMinutes') {
              setEditMinutes(value);
            } else if (pickerState === 'editDate') {
              setEditDate(value);
            }
            setPickerState(null);
          }}
        />
      ) : null}
    </Screen>
  );
}

function ProfitCalculatorScreen() {
  const {contentWidth, isTablet} = useResponsiveLayout();
  const [materialsCost, setMaterialsCost] = useState('');
  const [packagingCost, setPackagingCost] = useState('');
  const [timeSpent, setTimeSpent] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [result, setResult] = useState<null | {
    laborCost: number;
    totalCost: number;
    netProfit: number;
    margin: number | null;
  }>(null);

  const calculate = () => {
    const values = {
      materialsCost: parseLocalizedNumber(materialsCost),
      packagingCost: parseLocalizedNumber(packagingCost),
      timeSpent: parseLocalizedNumber(timeSpent),
      hourlyRate: parseLocalizedNumber(hourlyRate),
      sellingPrice: parseLocalizedNumber(sellingPrice),
    };

    const nextErrors = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, Number.isNaN(value) || value < 0]),
    );
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    const laborCost = values.timeSpent * values.hourlyRate;
    const totalCost = values.materialsCost + values.packagingCost + laborCost;
    const netProfit = values.sellingPrice - totalCost;
    const margin = values.sellingPrice === 0 ? null : (netProfit / values.sellingPrice) * 100;

    setResult({laborCost, totalCost, netProfit, margin});
  };

  const statusColor = !result
    ? colors.text
    : result.netProfit > 0
      ? colors.accentSoft
      : result.netProfit < 0
        ? colors.danger
        : colors.textMuted;

  return (
    <Screen scrollable>
      <View style={[styles.centeredContent, {maxWidth: contentWidth}]}>
        <TitleBlock
          title="Cost & Profit Calculator"
          subtitle="Calculate production cost, labor value, net profit, and margin."
        />
        <View style={[styles.twoColumnLayout, isTablet && styles.twoColumnLayoutTablet]}>
          <View style={styles.flexSection}>
            <Card>
              <View style={styles.stack}>
                <Field
                  label="Materials Cost"
                  value={materialsCost}
                  onChangeText={setMaterialsCost}
                  keyboardType="decimal-pad"
                  error={errors.materialsCost}
                />
                <Field
                  label="Packaging Cost"
                  value={packagingCost}
                  onChangeText={setPackagingCost}
                  keyboardType="decimal-pad"
                  error={errors.packagingCost}
                />
                <Field
                  label="Time Spent"
                  value={timeSpent}
                  onChangeText={setTimeSpent}
                  suffix="hours"
                  keyboardType="decimal-pad"
                  error={errors.timeSpent}
                />
                <Field
                  label="Hourly Rate"
                  value={hourlyRate}
                  onChangeText={setHourlyRate}
                  keyboardType="decimal-pad"
                  error={errors.hourlyRate}
                />
                <Field
                  label="Selling Price"
                  value={sellingPrice}
                  onChangeText={setSellingPrice}
                  keyboardType="decimal-pad"
                  error={errors.sellingPrice}
                />
              </View>
            </Card>
            <View style={styles.spacer16} />
            <AppButton title="Calculate" onPress={calculate} />
          </View>
          {result ? (
            <View style={styles.flexSection}>
              <Card>
                <Text style={styles.sectionLabel}>RESULTS</Text>
                <View style={styles.stack}>
                  <ResultRow label="Labor Cost" value={formatCurrency(result.laborCost)} />
                  <ResultRow
                    label="Total Product Cost"
                    value={formatCurrency(result.totalCost)}
                  />
                  <ResultRow
                    label="Net Profit"
                    value={formatCurrency(result.netProfit)}
                    valueStyle={{color: statusColor}}
                  />
                  <ResultRow
                    label="Profit Margin"
                    value={result.margin === null ? '—' : formatPercent(result.margin)}
                  />
                </View>
              </Card>
            </View>
          ) : null}
        </View>
      </View>
    </Screen>
  );
}

function ShoppingListsScreen({navigation}: {navigation: any}) {
  const {shoppingLists} = useAppContext();
  const {contentWidth, columns, isTablet} = useResponsiveLayout();
  const rows = toRows(shoppingLists, columns);

  return (
    <Screen scrollable>
      <View style={[styles.centeredContent, {maxWidth: contentWidth}]}>
        <TitleBlock
          title="Materials Shopping Lists"
          subtitle="Prepare everything you need before starting a project."
        />
        <View style={styles.stack}>
          {rows.map((row, rowIndex) => (
            <View
              key={`shopping-row-${rowIndex}`}
              style={[styles.gridRow, !isTablet && styles.gridRowSingle]}>
              {row.map(list => {
                const purchased = list.items.filter(item => item.checked).length;

                return (
                  <View key={list.id} style={styles.gridItem}>
                    <Card>
                      <HeroImage source={list.image} />
                      <View style={styles.listRow}>
                        <View style={styles.grow}>
                          <Text style={styles.cardTitle}>{list.title}</Text>
                          <Text style={styles.dimText}>{list.items.length} materials</Text>
                          <Text style={styles.accentText}>
                            {purchased} of {list.items.length} purchased
                          </Text>
                        </View>
                        <Pressable
                          onPress={() =>
                            navigation.navigate('ShoppingDetail', {listId: list.id})
                          }>
                          <Text style={styles.openLink}>Open List ›</Text>
                        </Pressable>
                      </View>
                    </Card>
                  </View>
                );
              })}
              {isTablet && row.length === 1 ? <View style={styles.gridItem} /> : null}
            </View>
          ))}
        </View>
        <View style={styles.spacer24} />
        <AppButton
          title="+ Add Shopping List"
          onPress={() => navigation.navigate('ShoppingCreate')}
        />
      </View>
    </Screen>
  );
}

function ShoppingListDetailScreen({route, navigation}: {route: any; navigation: any}) {
  const {shoppingLists, updateShoppingItem, deleteShoppingList} = useAppContext();
  const {contentWidth} = useResponsiveLayout();
  const list = shoppingLists.find(item => item.id === route.params.listId) as ShoppingList;

  return (
    <Screen scrollable>
      <View style={[styles.centeredContent, {maxWidth: contentWidth}]}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>
        <TitleBlock title={list.title} subtitle="" />
        <Card>
          <View style={styles.stack}>
            {list.items.map(item => (
              <Pressable
                key={item.id}
                onPress={() => updateShoppingItem(list.id, item.id)}
                style={styles.checkboxRow}>
                <View style={[styles.checkbox, item.checked && styles.checkboxChecked]}>
                  {item.checked ? <Text style={styles.checkboxTick}>✓</Text> : null}
                </View>
                <Text style={[styles.bodyText, styles.grow, item.checked && styles.bodyTextDone]}>
                  {item.name}
                </Text>
                <Text style={styles.dimText}>{item.quantity}</Text>
              </Pressable>
            ))}
          </View>
        </Card>
        {!list.projectId ? (
          <>
            <View style={styles.spacer16} />
            <AppButton
              title="Delete List"
              onPress={() => {
                deleteShoppingList(list.id);
                navigation.goBack();
              }}
              variant="outline"
            />
          </>
        ) : null}
      </View>
    </Screen>
  );
}

function ShoppingCreateScreen({navigation}: {navigation: any}) {
  const {addShoppingList} = useAppContext();
  const {contentWidth, isTablet} = useResponsiveLayout();
  const [title, setTitle] = useState('');
  const [items, setItems] = useState([{name: '', quantity: ''}]);

  const updateItem = (index: number, key: 'name' | 'quantity', value: string) => {
    setItems(current =>
      current.map((item, itemIndex) =>
        itemIndex === index ? {...item, [key]: value} : item,
      ),
    );
  };

  const deleteItem = (index: number) => {
    setItems(current => (current.length > 1 ? current.filter((_, itemIndex) => itemIndex !== index) : current));
  };

  return (
    <Screen scrollable>
      <View style={[styles.centeredContent, {maxWidth: contentWidth}]}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>
        <TitleBlock title="Create Shopping List" subtitle="" />
        <Card>
          <View style={styles.stack}>
            <View style={styles.listHeaderRow}>
              <Text style={styles.listNameTitle}>List Name</Text>
              <Field label="" value={title} onChangeText={setTitle} placeholder="New List" />
            </View>
            <View style={styles.materialHeader}>
              <Text style={styles.cardTitle}>Material</Text>
              <Text style={styles.cardTitle}>Quantity</Text>
            </View>
            {items.map((item, index) => (
              <View
                key={`${item.name}-${index}`}
                style={[styles.createRow, isTablet && styles.createRowTablet]}>
                <View style={styles.grow}>
                  <Field
                    label=""
                    value={item.name}
                    onChangeText={value => updateItem(index, 'name', value)}
                  />
                </View>
                <View style={styles.quantityField}>
                  <Field
                    label=""
                    value={item.quantity}
                    onChangeText={value => updateItem(index, 'quantity', value)}
                  />
                </View>
                <Pressable onPress={() => deleteItem(index)} style={[styles.smallAction, styles.inlineDeleteAction]}>
                  <Text style={[styles.smallActionText, styles.deleteActionText]}>Delete</Text>
                </Pressable>
              </View>
            ))}
            <AppButton
              title="Add Position"
              variant="secondary"
              onPress={() => setItems(current => [...current, {name: '', quantity: ''}])}
            />
          </View>
        </Card>
        <View style={styles.spacer16} />
        <View style={[styles.formActions, isTablet && styles.formActionsTablet]}>
          <View style={styles.grow}>
            <AppButton
              title="Save"
              onPress={() => {
                addShoppingList(title, items);
                navigation.goBack();
              }}
            />
          </View>
          <View style={[styles.grow, isTablet && styles.formActionGap]}>
            <AppButton title="Cancel" onPress={() => navigation.goBack()} variant="secondary" />
          </View>
        </View>
      </View>
    </Screen>
  );
}

function InventoryScreen() {
  const {inventoryItems, addInventoryItem, deleteInventoryItem, useInventoryItem} = useAppContext();
  const {contentWidth, isTablet} = useResponsiveLayout();
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('');
  const [price, setPrice] = useState('');
  const [usageInputs, setUsageInputs] = useState<Record<string, string>>({});
  const [inventoryPickerState, setInventoryPickerState] = useState<null | 'unit'>(null);
  const unitOptions = ['g', 'kg', 'ml', 'l', 'm', 'cm', 'piece', 'pair', 'sheet', 'spool'];

  return (
    <Screen scrollable>
      <View style={[styles.centeredContent, {maxWidth: contentWidth}]}>
        <TitleBlock
          title="Material Inventory"
          subtitle="Save purchased materials, record the amount used, and monitor what remains."
        />
        {!inventoryItems.length ? (
          <View style={[styles.emptyWrap, isTablet && styles.emptyWrapTablet]}>
            <Text style={styles.emptyText}>
              Your inventory is empty. Add a material to begin tracking its quantity and usage.
            </Text>
            <Image
              source={appImages.inventoryEmpty}
              style={[styles.emptyImage, isTablet && styles.emptyImageTablet]}
              resizeMode="contain"
            />
          </View>
        ) : (
          <View style={[styles.twoColumnLayout, isTablet && styles.twoColumnLayoutTablet]}>
            <View style={styles.flexSection}>
              <View style={styles.stack}>
                {inventoryItems.map(item => {
                  const ratio =
                    item.initialQuantity === 0
                      ? 0
                      : item.remainingQuantity / item.initialQuantity;
                  const color =
                    ratio < 0.25
                      ? colors.danger
                      : ratio < 0.5
                        ? colors.warning
                        : colors.success;

                  return (
                    <Card key={item.id}>
                      <View style={styles.listRow}>
                        <Text style={styles.cardTitle}>{item.name}</Text>
                        {item.price ? (
                          <Text style={styles.accentValue}>
                            {formatCurrency(item.price)}
                          </Text>
                        ) : null}
                      </View>
                      <View style={styles.listRow}>
                        <View>
                          <Text style={styles.dimText}>Starting Quantity</Text>
                          <Text style={styles.bodyText}>
                            {item.initialQuantity} {item.unit}
                          </Text>
                        </View>
                        <View>
                          <Text style={styles.dimText}>Remaining</Text>
                          <Text style={styles.bodyText}>
                            {item.remainingQuantity} {item.unit}
                          </Text>
                        </View>
                      </View>
                      <View style={styles.progressTrack}>
                        <View
                          style={[
                            styles.progressFill,
                            {
                              width: `${Math.max(ratio * 100, 6)}%`,
                              backgroundColor: color,
                            },
                          ]}
                        />
                      </View>
                      <View style={styles.spacer12} />
                      <Field
                        label={`Used (${item.unit})`}
                        value={usageInputs[item.id] ?? ''}
                        onChangeText={value =>
                          setUsageInputs(current => ({...current, [item.id]: value}))
                        }
                        keyboardType="decimal-pad"
                      />
                      <View style={styles.spacer12} />
                      <Text style={[styles.dimText, {color}]}>
                        Current Remaining: {item.remainingQuantity} {item.unit} —{' '}
                        {Math.max(ratio * 100, 0).toFixed(0)}%
                      </Text>
                      <View style={styles.spacer12} />
                      <AppButton
                        title="Confirm Usage"
                        onPress={() => {
                          const amount = parseLocalizedNumber(usageInputs[item.id] ?? '');
                          if (useInventoryItem(item.id, amount)) {
                            setUsageInputs(current => ({...current, [item.id]: ''}));
                          }
                        }}
                        variant="secondary"
                      />
                      <View style={styles.spacer12} />
                      <AppButton
                        title="Delete Material"
                        onPress={() => deleteInventoryItem(item.id)}
                        variant="outline"
                      />
                    </Card>
                  );
                })}
              </View>
            </View>
            <View style={styles.flexSection}>
              <Card>
                <Text style={styles.sectionLabel}>STATUS GUIDE</Text>
                <View style={styles.stack}>
                  <LegendRow color={colors.success} label="More than 50% remaining" />
                  <LegendRow color={colors.warning} label="Less than 50% remaining" />
                  <LegendRow color={colors.danger} label="Less than 25% remaining" />
                </View>
              </Card>
            </View>
          </View>
        )}
        <View style={styles.spacer24} />
        <AppButton title="+ Add Material" onPress={() => setShowModal(true)} />
      </View>
      {showModal ? (
        <OverlayCard title="Add Material" onClose={() => setShowModal(false)} wide={isTablet}>
          <View style={styles.stack}>
            <Field label="Material Name" value={name} onChangeText={setName} />
            <View style={styles.createRow}>
              <View style={styles.grow}>
                <Field
                  label="Starting Quantity"
                  value={quantity}
                  onChangeText={setQuantity}
                  keyboardType="decimal-pad"
                />
              </View>
              <View style={styles.unitField}>
                <SelectField label="Unit" value={unit} placeholder="Select" onPress={() => setInventoryPickerState('unit')} />
              </View>
            </View>
            <Field
              label="Price"
              value={price}
              onChangeText={setPrice}
              keyboardType="decimal-pad"
            />
            <AppButton
              title="Save Material"
              onPress={() => {
                const parsedQuantity = parseLocalizedNumber(quantity);
                const parsedPrice = parseLocalizedNumber(price);
                if (Number.isNaN(parsedQuantity) || parsedQuantity < 0) {
                  return;
                }
                addInventoryItem({
                  name: name.trim(),
                  initialQuantity: parsedQuantity,
                  unit: unit.trim(),
                  price: Number.isNaN(parsedPrice) ? undefined : parsedPrice,
                });
                setName('');
                setQuantity('');
                setUnit('');
                setPrice('');
                setShowModal(false);
              }}
            />
            <AppButton title="Cancel" onPress={() => setShowModal(false)} variant="secondary" />
          </View>
        </OverlayCard>
      ) : null}
      {inventoryPickerState ? (
        <OptionPicker
          title="Select Unit"
          options={unitOptions}
          onClose={() => setInventoryPickerState(null)}
          onSelect={value => {
            setUnit(value);
            setInventoryPickerState(null);
          }}
        />
      ) : null}
    </Screen>
  );
}

function SmartPricingScreen() {
  const {contentWidth, isTablet} = useResponsiveLayout();
  const [productCost, setProductCost] = useState('');
  const [desiredProfit, setDesiredProfit] = useState('');
  const [promoDiscount, setPromoDiscount] = useState('');
  const [result, setResult] = useState<null | {
    retail: {price: number; profit: number; margin: number};
    wholesale: {price: number; profit: number; margin: number};
    promo: {price: number; profit: number; margin: number};
  }>(null);

  const calculate = () => {
    const cost = parseLocalizedNumber(productCost);
    const profitPercent = parseLocalizedNumber(desiredProfit);
    const discount = parseLocalizedNumber(promoDiscount);

    if ([cost, profitPercent, discount].some(value => Number.isNaN(value) || value < 0)) {
      return;
    }

    const retailPrice = cost * (1 + profitPercent / 100);
    const wholesalePrice = retailPrice * 0.9;
    const promoPrice = retailPrice * (1 - discount / 100);
    const resultFactory = (price: number) => ({
      price,
      profit: price - cost,
      margin: price === 0 ? 0 : ((price - cost) / price) * 100,
    });

    setResult({
      retail: resultFactory(retailPrice),
      wholesale: resultFactory(wholesalePrice),
      promo: resultFactory(promoPrice),
    });
  };

  return (
    <Screen scrollable>
      <View style={[styles.centeredContent, {maxWidth: contentWidth}]}>
        <TitleBlock
          title="Smart Price Calculator"
          subtitle="Compare retail, wholesale, and promotional prices."
        />
        <View style={[styles.twoColumnLayout, isTablet && styles.twoColumnLayoutTablet]}>
          <View style={styles.flexSection}>
            <Card>
              <View style={styles.stack}>
                <Field
                  label="Product Cost"
                  value={productCost}
                  onChangeText={setProductCost}
                  keyboardType="decimal-pad"
                />
                <Field
                  label="Desired Profit"
                  value={desiredProfit}
                  onChangeText={setDesiredProfit}
                  suffix="%"
                  keyboardType="decimal-pad"
                />
                <Field
                  label="Promotional Discount"
                  value={promoDiscount}
                  onChangeText={setPromoDiscount}
                  suffix="%"
                  keyboardType="decimal-pad"
                />
              </View>
            </Card>
            <View style={styles.spacer16} />
            <AppButton title="Calculate Prices" onPress={calculate} />
            {!result ? (
              <Image
                source={appImages.pricingHero}
                style={[styles.pricingImage, isTablet && styles.pricingImageTablet]}
                resizeMode="contain"
              />
            ) : null}
          </View>
          {result ? (
            <View style={styles.flexSection}>
              <View style={styles.stack}>
                <PricingCard
                  title="Retail Price"
                  label="Recommended Price"
                  data={result.retail}
                  highlight
                />
                <PricingCard
                  title="Wholesale Price"
                  label="Recommended Price"
                  data={result.wholesale}
                />
                <PricingCard
                  title="Promotional Price"
                  label="Discounted Price"
                  data={result.promo}
                  showStatus
                />
              </View>
            </View>
          ) : null}
        </View>
      </View>
    </Screen>
  );
}

function OverlayCard({
  title,
  onClose,
  children,
  wide,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <View style={styles.overlay}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      <View style={[styles.modalCard, wide && styles.modalCardWide]}>
        <Text style={styles.modalTitle}>{title}</Text>
        {children}
      </View>
    </View>
  );
}

function OptionPicker({
  title,
  options,
  onSelect,
  onClose,
}: {
  title: string;
  options: string[];
  onSelect: (value: string) => void;
  onClose: () => void;
}) {
  return (
    <View style={styles.overlay}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      <View style={styles.optionCard}>
        <Text style={styles.modalTitle}>{title}</Text>
        <View style={styles.optionList}>
          {options.map(option => (
            <Pressable key={option} onPress={() => onSelect(option)} style={styles.optionItem}>
              <Text style={styles.optionText}>{option}</Text>
            </Pressable>
          ))}
        </View>
        <AppButton title="Close" onPress={onClose} variant="secondary" />
      </View>
    </View>
  );
}

function ResultRow({
  label,
  value,
  valueStyle,
}: {
  label: string;
  value: string;
  valueStyle?: object;
}) {
  return (
    <View style={styles.resultRow}>
      <Text style={styles.bodyText}>{label}</Text>
      <Text style={[styles.resultValue, valueStyle]}>{value}</Text>
    </View>
  );
}

function LegendRow({color, label}: {color: string; label: string}) {
  return (
    <View style={styles.legendRow}>
      <View style={[styles.legendDot, {backgroundColor: color}]} />
      <Text style={styles.dimText}>{label}</Text>
    </View>
  );
}

function PricingCard({
  title,
  label,
  data,
  highlight,
  showStatus,
}: {
  title: string;
  label: string;
  data: {price: number; profit: number; margin: number};
  highlight?: boolean;
  showStatus?: boolean;
}) {
  const profitable = data.profit >= 0;

  return (
    <Card>
      <Text style={[styles.sectionLabel, highlight && {color: colors.accentSoft}]}>
        {title.toUpperCase()}
      </Text>
      <View style={styles.stack}>
        <ResultRow
          label={label}
          value={formatCurrency(data.price)}
          valueStyle={highlight ? {color: colors.accentSoft} : undefined}
        />
        <ResultRow label="Estimated Profit" value={formatCurrency(data.profit)} />
        <ResultRow label="Margin" value={formatPercent(data.margin)} />
        {showStatus ? (
          <View style={styles.resultRow}>
            <Text style={styles.bodyText}>Status</Text>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor: profitable
                    ? 'rgba(101,199,121,0.2)'
                    : 'rgba(227,93,106,0.2)',
                },
              ]}>
              <Text
                style={[
                  styles.statusText,
                  {color: profitable ? colors.success : colors.danger},
                ]}>
                {profitable ? 'Profitable' : 'Below Cost'}
              </Text>
            </View>
          </View>
        ) : null}
      </View>
    </Card>
  );
}

function ProjectsNavigator() {
  return (
    <ProjectsStack.Navigator screenOptions={{headerShown: false}}>
      <ProjectsStack.Screen name="ProjectLibrary" component={ProjectLibraryScreen} />
      <ProjectsStack.Screen name="ProjectDetail" component={ProjectDetailScreen} />
    </ProjectsStack.Navigator>
  );
}

function ShoppingNavigator() {
  return (
    <ShoppingStack.Navigator screenOptions={{headerShown: false}}>
      <ShoppingStack.Screen name="ShoppingLists" component={ShoppingListsScreen} />
      <ShoppingStack.Screen name="ShoppingDetail" component={ShoppingListDetailScreen} />
      <ShoppingStack.Screen name="ShoppingCreate" component={ShoppingCreateScreen} />
    </ShoppingStack.Navigator>
  );
}

function FloatingTabBar({state, descriptors, navigation}: any) {
  const {isTablet, contentWidth} = useResponsiveLayout();

  return (
    <View style={[styles.tabOuter, isTablet && styles.tabOuterTablet]}>
      <View
        style={[
          styles.tabInner,
          isTablet && styles.tabInnerTablet,
          {maxWidth: isTablet ? Math.min(contentWidth, 840) : undefined},
        ]}>
        {state.routes.map((route: any, index: number) => {
          const focused = state.index === index;
          const {options} = descriptors[route.key];
          const label = options.tabBarLabel ?? options.title ?? route.name;

          return (
            <Pressable
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              style={styles.tabButton}>
              <Text style={[styles.tabIcon, focused && styles.tabIconFocused]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{headerShown: false}}
      tabBar={props => <FloatingTabBar {...props} />}>
      <Tab.Screen name="📚" component={ProjectsNavigator} />
      <Tab.Screen name="⏱️" component={TimerScreen} />
      <Tab.Screen name="🧾" component={ProfitCalculatorScreen} />
      <Tab.Screen name="🛍️" component={ShoppingNavigator} />
      <Tab.Screen name="📦" component={InventoryScreen} />
      <Tab.Screen name="🏷️" component={SmartPricingScreen} />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{headerShown: false}}>
        <RootStack.Screen name="Splash" component={SplashScreen} />
        <RootStack.Screen name="Onboarding" component={OnboardingScreen} />
        <RootStack.Screen name="Main" component={MainTabs} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: colors.backgroundDark,
    justifyContent: 'flex-end',
  },
  splashImage: {
    ...StyleSheet.absoluteFill,
    width: undefined,
    height: undefined,
  },
  splashOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.04)',
  },
  webViewWrap: {
    alignItems: 'center',
    paddingBottom: 42,
  },
  webView: {
    width: 160,
    height: 160,
    backgroundColor: 'rgba(0,0,0,0.01)',
  },
  webViewTablet: {
    width: 180,
    height: 180,
  },
  webViewContainer: {
    backgroundColor: 'transparent',
  },
  centeredContent: {
    width: '100%',
    alignSelf: 'center',
  },
  onboardingScreenContent: {
    flex: 1,
  },
  onboardingWrap: {
    flex: 1,
    justifyContent: 'space-between',
    gap: spacing.lg,
  },
  onboardingWrapTablet: {
    justifyContent: 'center',
    gap: spacing.xl,
  },
  onboardingTopSection: {
    gap: spacing.lg,
  },
  onboardingTopSectionTablet: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xl,
  },
  onboardingCopy: {
    gap: spacing.sm,
  },
  onboardingCopyTablet: {
    flex: 0.9,
    maxWidth: 340,
  },
  tagline: {
    color: colors.accentSoft,
    fontSize: 13,
    letterSpacing: 2,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  onboardingTitle: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
  },
  onboardingTitleTablet: {
    fontSize: 48,
  },
  onboardingVisual: {
    width: '100%',
  },
  onboardingVisualTablet: {
    flex: 1.1,
  },
  onboardingImage: {
    width: '100%',
    height: 380,
    borderRadius: radius.lg,
  },
  onboardingImageTablet: {
    height: 560,
  },
  onboardingFade: {
    marginTop: -130,
    height: 130,
    width: '100%',
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
    backgroundColor: 'rgba(138, 67, 22, 0.72)',
  },
  onboardingTextWrap: {
    gap: spacing.sm,
  },
  onboardingHeading: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
  },
  onboardingHeadingTablet: {
    fontSize: 34,
    lineHeight: 40,
  },
  onboardingDescription: {
    color: colors.textMuted,
    fontSize: 16,
    lineHeight: 28,
  },
  onboardingDescriptionTablet: {
    fontSize: 18,
    lineHeight: 32,
  },
  onboardingButtonWrap: {
    width: '100%',
  },
  onboardingButtonWrapTablet: {
    width: 280,
  },
  onboardingPhoneWrap: {
    paddingTop: spacing.xs,
    minHeight: '100%',
    justifyContent: 'flex-start',
  },
  onboardingPhoneCard: {
    marginTop: spacing.md,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  onboardingPhoneImage: {
    width: '100%',
    height: 360,
    borderRadius: radius.lg,
  },
  onboardingPhoneFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 150,
    backgroundColor: 'rgba(138, 67, 22, 0.74)',
  },
  onboardingPhoneTextWrap: {
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  onboardingPhoneButton: {
    marginTop: spacing.xl,
  },
  onboardingPrimaryButton: {
    backgroundColor: '#7A4B2A',
    borderWidth: 3,
    borderColor: '#F3C64D',
    shadowColor: '#F3C64D',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 0},
    elevation: 4,
  },
  onboardingPrimaryButtonText: {
    color: '#FFF7EF',
  },
  stack: {
    gap: spacing.md,
  },
  gridRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  gridRowSingle: {
    flexDirection: 'column',
  },
  gridItem: {
    flex: 1,
  },
  detailLayout: {
    gap: spacing.md,
  },
  detailLayoutTablet: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  detailColumn: {
    flex: 1,
  },
  inlineRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    flexWrap: 'wrap',
  },
  spacer12: {
    height: spacing.sm,
  },
  spacer16: {
    height: spacing.md,
  },
  spacer24: {
    height: spacing.xl,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: spacing.sm,
  },
  cardTitleSmall: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: spacing.md,
  },
  backText: {
    color: colors.textMuted,
    fontSize: 16,
  },
  bodyText: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
    flexShrink: 1,
  },
  bodyTextDone: {
    textDecorationLine: 'line-through',
    color: colors.textMuted,
  },
  dimText: {
    color: colors.textMuted,
    fontSize: 15,
  },
  sectionLabel: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1.6,
    marginBottom: spacing.md,
  },
  sectionHeader: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: spacing.md,
  },
  listRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  twoColumnLayout: {
    gap: spacing.lg,
  },
  twoColumnLayoutTablet: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  flexSection: {
    flex: 1,
  },
  timerValue: {
    color: colors.text,
    fontSize: 58,
    fontWeight: '900',
    textAlign: 'center',
    marginVertical: spacing.lg,
  },
  timerValueTablet: {
    fontSize: 82,
    marginVertical: spacing.xl,
  },
  timerActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  timerActionsTablet: {
    maxWidth: 560,
    alignSelf: 'center',
  },
  timerActionItem: {
    flex: 1,
    maxWidth: 124,
  },
  grow: {
    flex: 1,
  },
  smallAction: {
    minWidth: 92,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallActionText: {
    color: colors.accentSoft,
    fontWeight: '700',
    fontSize: 17,
  },
  entryActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
  },
  timerEntryCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  timerEntryCardActive: {
    borderColor: colors.accentSoft,
    shadowColor: colors.accentSoft,
    shadowOpacity: 0.22,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 0},
  },
  deleteAction: {
    borderColor: colors.danger,
  },
  deleteActionText: {
    color: colors.danger,
  },
  inlineDeleteAction: {
    minWidth: 84,
    paddingHorizontal: spacing.md,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  modalCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    padding: spacing.lg,
    gap: spacing.md,
  },
  modalCardWide: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },
  optionCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    padding: spacing.lg,
    gap: spacing.md,
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    maxHeight: '72%',
  },
  optionList: {
    gap: spacing.sm,
  },
  optionItem: {
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#7A3912',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  optionText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  modalTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: spacing.sm,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  resultValue: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  accentText: {
    color: colors.accentSoft,
    fontSize: 15,
    marginTop: 6,
  },
  openLink: {
    color: colors.accentSoft,
    fontSize: 16,
    fontWeight: '700',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  checkboxTick: {
    color: '#FFF',
    fontWeight: '900',
  },
  listHeaderRow: {
    gap: spacing.md,
  },
  listNameTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  materialHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  createRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-end',
  },
  createRowTablet: {
    alignItems: 'stretch',
  },
  quantityField: {
    width: '35%',
  },
  unitField: {
    width: 92,
  },
  formActions: {
    gap: spacing.sm,
  },
  formActionsTablet: {
    flexDirection: 'row',
  },
  formActionGap: {
    marginLeft: spacing.sm,
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },
  emptyWrapTablet: {
    paddingVertical: 40,
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 16,
    lineHeight: 28,
    textAlign: 'center',
    maxWidth: 320,
    marginBottom: spacing.lg,
  },
  emptyImage: {
    width: 260,
    height: 280,
  },
  emptyImageTablet: {
    width: 360,
    height: 380,
  },
  progressTrack: {
    height: 8,
    backgroundColor: 'rgba(14, 40, 36, 0.35)',
    borderRadius: radius.pill,
    marginTop: spacing.md,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: radius.pill,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 999,
  },
  accentValue: {
    color: colors.accentSoft,
    fontSize: 18,
    fontWeight: '800',
  },
  pricingImage: {
    width: 210,
    height: 210,
    alignSelf: 'center',
    marginTop: spacing.xxl,
  },
  pricingImageTablet: {
    width: 290,
    height: 290,
    marginTop: 56,
  },
  statusBadge: {
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  statusText: {
    fontWeight: '800',
  },
  tabOuter: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 30,
  },
  tabOuterTablet: {
    left: 28,
    right: 28,
    bottom: 34,
  },
  tabInner: {
    minHeight: 76,
    borderRadius: radius.xl,
    backgroundColor: '#6B300E',
    borderWidth: 1,
    borderColor: 'rgba(255, 214, 186, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    shadowColor: '#2A1204',
    shadowOpacity: 0.28,
    shadowRadius: 18,
    shadowOffset: {width: 0, height: 10},
    elevation: 12,
    alignSelf: 'center',
    width: '100%',
  },
  tabInnerTablet: {
    minHeight: 88,
    paddingHorizontal: 24,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
  },
  tabIcon: {
    fontSize: 22,
    opacity: 0.55,
  },
  tabIconFocused: {
    opacity: 1,
  },
});
