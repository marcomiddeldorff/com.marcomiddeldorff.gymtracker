import React, { useRef } from 'react';
import {
    Animated, // Wird immer noch für die Typen von progress/dragX benötigt
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';

import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { Card } from './ui/card';
import { IconSymbol } from './ui/icon-symbol';
// ------------------------------

type ItemWithId = { id: string; [key: string]: any };

// 2. Props-Interface
interface SwipeableCardProps<T extends ItemWithId> {
    item: T;
    children?: React.ReactNode;
    onDelete?: (id: string) => void;
    onEdit?: (id: string) => void;
}


// --- Aktionen (Rechts) ---

// Die Typ-Signatur ist identisch und verwendet weiterhin Animated-Typen
const renderRightActions = (
    progress: Animated.AnimatedInterpolation<number>,
    dragX: Animated.AnimatedInterpolation<number>,
    onPressDelete: () => void,
    onPressEdit: () => void
) => {
    // ... (Inhalt ist identisch)
    return (
        <View style={styles.rightActionContainer}>
            <TouchableOpacity
                style={[styles.actionButton, styles.editButton]}
                onPress={onPressEdit}
            >
                <IconSymbol size={18} name="pencil" color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.actionButton, styles.deleteButton]}
                onPress={onPressDelete}
            >
                <IconSymbol size={18} name="trash.circle" color="#fff" />
            </TouchableOpacity>
        </View>
    );
};


// --- Die Hauptkomponente ---

export const SwipeableCard = <T extends ItemWithId>({ 
    item, 
    children, 
    onDelete, 
    onEdit 
}: SwipeableCardProps<T>) => {

    // Der Typ der Ref ist jetzt der importierte ReanimatedSwipeable
    const swipeableRef = useRef<Swipeable>(null);

    const handleEdit = () => {
        onEdit(item.id);
        swipeableRef.current?.close();
    };

    const handleDelete = () => {
        onDelete(item.id);
        swipeableRef.current?.close();
    };

    return (
        <Swipeable
            ref={swipeableRef}
            renderRightActions={(progress, dragX) =>
                renderRightActions(progress, dragX, handleDelete, handleEdit)
            }
            overshootRight={false}
        >
            <Card>
                {children}
            </Card>
        </Swipeable>
    );
}

export default SwipeableCard;

// --- Styles (unverändert) ---
const styles = StyleSheet.create({
    card: {
        padding: 20,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderColor: '#eee',
    },
    rightActionContainer: {
        flexDirection: 'row',
    },
    actionButton: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 55,
    },
    actionText: {
        color: 'white',
        fontWeight: '600',
    },
    editButton: {
        backgroundColor: '#f1b81bff'
    },
    deleteButton: {
        backgroundColor: 'red',
        borderEndEndRadius: 8,
        borderEndStartRadius: 8
    },
});