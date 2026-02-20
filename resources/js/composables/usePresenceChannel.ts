import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { echoManager } from '@/lib/echoManager';

export function usePresenceChannel(
    enabled: () => boolean,
    channelName: () => string,
) {
    const connected = ref(false);
    const members = ref<Record<string, any>>({});
    const count = ref(0);

    const here = (allMembers: any[]) => {
        const map = allMembers.reduce<Record<string, any>>((acc, member) => {
            acc[member.id] = member;
            return acc;
        }, {});
        members.value = map;
        count.value = allMembers.length;
        connected.value = true;
    };

    const joining = (member: any) => {
        members.value = { ...members.value, [member.id]: member };
        count.value += 1;
    };

    const leaving = (member: any) => {
        const clone = { ...members.value };
        delete clone[member.id];
        members.value = clone;
        count.value = Math.max(0, count.value - 1);
    };

    const subscribe = () => {
        if (!enabled() || !channelName()) {
            return;
        }
        echoManager.subscribePresence(channelName(), here, joining, leaving);
    };

    const unsubscribe = () => {
        if (!channelName()) {
            return;
        }
        echoManager.unsubscribePresence(channelName(), here, joining, leaving);
        connected.value = false;
        members.value = {};
        count.value = 0;
    };

    onMounted(subscribe);
    watch([enabled, channelName], () => {
        unsubscribe();
        subscribe();
    });
    onBeforeUnmount(unsubscribe);

    return { connected, members, count, subscribe, unsubscribe };
}
