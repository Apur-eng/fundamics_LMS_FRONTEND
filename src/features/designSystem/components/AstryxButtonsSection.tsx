import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from '../../../components/common/Text';
import { AstryxColorTokens } from '../astryxTheme';

export interface AstryxButtonsSectionProps {
  colors: AstryxColorTokens;
}

export const AstryxButtonsSection: React.FC<AstryxButtonsSectionProps> = ({ colors }) => {
  const [clickCount, setClickCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);

  const simulateAsyncAction = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setClickCount((prev) => prev + 1);
    }, 1200);
  };

  const getButtonStyles = (
    variant: 'primary' | 'secondary' | 'ghost' | 'destructive',
    size: 'sm' | 'md' | 'lg'
  ) => {
    // Height & padding by size
    const sizeStyles = {
      sm: { height: 32, paddingHorizontal: 10, fontSize: 11, iconSize: 13 },
      md: { height: 40, paddingHorizontal: 14, fontSize: 13, iconSize: 16 },
      lg: { height: 48, paddingHorizontal: 20, fontSize: 15, iconSize: 18 },
    }[size];

    // Colors by variant
    let bg = colors.surfaceVariant;
    let textColor = colors.textPrimary;
    let borderColor = colors.border;
    let borderW = 1;

    if (variant === 'primary') {
      bg = colors.accent;
      textColor = colors.onAccent;
      borderColor = colors.accent;
    } else if (variant === 'secondary') {
      bg = colors.surface;
      textColor = colors.textPrimary;
      borderColor = colors.borderEmphasized;
    } else if (variant === 'ghost') {
      bg = 'transparent';
      textColor = colors.textPrimary;
      borderColor = 'transparent';
      borderW = 0;
    } else if (variant === 'destructive') {
      bg = colors.danger;
      textColor = '#FFFFFF';
      borderColor = colors.danger;
    }

    if (isDisabled) {
      bg = colors.surfaceVariant;
      textColor = colors.textMuted;
      borderColor = colors.border;
    }

    return { sizeStyles, bg, textColor, borderColor, borderW };
  };

  const renderAstryxButton = ({
    label,
    variant = 'secondary',
    size = 'md',
    icon,
    endCount,
    isIconOnly = false,
    onPress,
  }: {
    label: string;
    variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
    size?: 'sm' | 'md' | 'lg';
    icon?: string;
    endCount?: number;
    isIconOnly?: boolean;
    onPress?: () => void;
  }) => {
    const { sizeStyles, bg, textColor, borderColor, borderW } = getButtonStyles(variant, size);

    return (
      <TouchableOpacity
        style={[
          styles.buttonBase,
          {
            backgroundColor: bg,
            borderColor,
            borderWidth: borderW,
            height: sizeStyles.height,
            paddingHorizontal: isIconOnly ? 0 : sizeStyles.paddingHorizontal,
            width: isIconOnly ? sizeStyles.height : undefined,
            borderRadius: 6,
          },
        ]}
        onPress={onPress || (() => setClickCount((c) => c + 1))}
        disabled={isDisabled || isLoading}
        activeOpacity={0.7}
      >
        {isLoading ? (
          <ActivityIndicator size="small" color={textColor} />
        ) : (
          <View style={styles.buttonContent}>
            {icon && (
              <Ionicons
                name={icon as any}
                size={sizeStyles.iconSize}
                color={textColor}
                style={!isIconOnly ? { marginRight: 6 } : undefined}
              />
            )}
            {!isIconOnly && (
              <Text
                weight="700"
                style={{
                  color: textColor,
                  fontSize: sizeStyles.fontSize,
                }}
              >
                {label}
              </Text>
            )}
            {endCount !== undefined && !isIconOnly && (
              <View style={[styles.endCountBadge, { backgroundColor: variant === 'primary' ? 'rgba(255,255,255,0.25)' : colors.surfaceVariant }]}>
                <Text variant="caption" weight="800" style={{ color: textColor, fontSize: 9 }}>
                  {endCount}
                </Text>
              </View>
            )}
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Interactive Controls Bar */}
      <View style={[styles.controlsBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.controlsLeft}>
          <Text variant="bodySmall" weight="700" style={{ color: colors.textPrimary }}>
            Button Live State Controls
          </Text>
          <Text variant="caption" style={{ color: colors.textSecondary }}>
            Clicks: {clickCount} | Loading: {isLoading ? 'Active' : 'Off'} | Disabled: {isDisabled ? 'Active' : 'Off'}
          </Text>
        </View>

        <View style={styles.controlsActions}>
          <TouchableOpacity
            style={[
              styles.controlBtn,
              {
                backgroundColor: isLoading ? colors.accent : colors.surfaceVariant,
                borderColor: colors.border,
              },
            ]}
            onPress={simulateAsyncAction}
            activeOpacity={0.7}
          >
            <Ionicons name="reload-outline" size={13} color={isLoading ? colors.onAccent : colors.textPrimary} />
            <Text
              variant="caption"
              weight="700"
              style={{
                color: isLoading ? colors.onAccent : colors.textPrimary,
                marginLeft: 4,
                fontSize: 10,
              }}
            >
              Simulate clickAction
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.controlBtn,
              {
                backgroundColor: isDisabled ? colors.warning : colors.surfaceVariant,
                borderColor: colors.border,
              },
            ]}
            onPress={() => setIsDisabled(!isDisabled)}
            activeOpacity={0.7}
          >
            <Text
              variant="caption"
              weight="700"
              style={{
                color: isDisabled ? '#FFFFFF' : colors.textPrimary,
                fontSize: 10,
              }}
            >
              {isDisabled ? 'Enable All' : 'Disable All'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 1. BUTTON VARIANTS */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          Visual Style Variants
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Astryx defines 4 distinct variants: primary, secondary (default), ghost, and destructive.
        </Text>

        <View style={styles.rowWrap}>
          {renderAstryxButton({ label: 'Primary Action', variant: 'primary', icon: 'checkmark-circle-outline' })}
          {renderAstryxButton({ label: 'Secondary Action', variant: 'secondary' })}
          {renderAstryxButton({ label: 'Ghost Action', variant: 'ghost' })}
          {renderAstryxButton({ label: 'Destructive', variant: 'destructive', icon: 'trash-outline' })}
        </View>
      </View>

      {/* 2. BUTTON SIZES */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          Control Sizes (sm, md, lg)
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Heights map directly to --size-element-* tokens: sm (32px), md (40px), lg (48px).
        </Text>

        <View style={[styles.rowWrap, { alignItems: 'center' }]}>
          {renderAstryxButton({ label: 'Small (32px)', variant: 'primary', size: 'sm' })}
          {renderAstryxButton({ label: 'Medium (40px)', variant: 'primary', size: 'md' })}
          {renderAstryxButton({ label: 'Large (48px)', variant: 'primary', size: 'lg' })}
        </View>
      </View>

      {/* 3. WITH ICONS & BADGE END-CONTENT */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          Leading Icons & Count endContent
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Buttons support leading icons and trailing count indicators as per the Astryx anatomy spec.
        </Text>

        <View style={styles.rowWrap}>
          {renderAstryxButton({ label: 'Download Report', variant: 'secondary', icon: 'download-outline' })}
          {renderAstryxButton({ label: 'Applications', variant: 'primary', icon: 'document-text-outline', endCount: 8 })}
          {renderAstryxButton({ label: 'Pending Approvals', variant: 'secondary', endCount: 14 })}
          {renderAstryxButton({ label: 'Options', isIconOnly: true, icon: 'ellipsis-horizontal' })}
          {renderAstryxButton({ label: 'Filter', isIconOnly: true, icon: 'filter-outline', variant: 'primary' })}
        </View>
      </View>

      {/* 4. BUTTON GROUP & ELEVATION */}
      <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text variant="h3" weight="700" style={{ color: colors.textPrimary, marginBottom: 4 }}>
          ButtonGroup & Floating Elevation
        </Text>
        <Text variant="caption" style={{ color: colors.textSecondary, marginBottom: 12 }}>
          Cohesive button clusters for pagination or segmented workflows.
        </Text>

        <View style={styles.buttonGroupContainer}>
          <TouchableOpacity
            style={[styles.groupBtnLeft, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={() => setClickCount((c) => c + 1)}
          >
            <Ionicons name="chevron-back" size={14} color={colors.textPrimary} />
            <Text variant="caption" weight="700" style={{ color: colors.textPrimary, marginLeft: 4 }}>
              Previous
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.groupBtnMid, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={() => setClickCount((c) => c + 1)}
          >
            <Text variant="caption" weight="700" style={{ color: colors.textPrimary }}>
              Page 1 of 12
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.groupBtnRight, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={() => setClickCount((c) => c + 1)}
          >
            <Text variant="caption" weight="700" style={{ color: colors.textPrimary, marginRight: 4 }}>
              Next
            </Text>
            <Ionicons name="chevron-forward" size={14} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
  },
  controlsBar: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  controlsLeft: {
    flex: 1,
  },
  controlsActions: {
    flexDirection: 'row',
    gap: 8,
  },
  controlBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 4,
    borderWidth: 1,
  },
  sectionCard: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  buttonBase: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  endCountBadge: {
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    marginLeft: 6,
  },
  buttonGroupContainer: {
    flexDirection: 'row',
    marginTop: 6,
  },
  groupBtnLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 36,
    borderWidth: 1,
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
  },
  groupBtnMid: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    height: 36,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  groupBtnRight: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 36,
    borderWidth: 1,
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
  },
});
