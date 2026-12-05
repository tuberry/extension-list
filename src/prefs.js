// SPDX-FileCopyrightText: tuberry
// SPDX-License-Identifier: GPL-3.0-or-later

import Gtk from 'gi://Gtk';

import * as UI from './ui.js';
import * as T from './util.js';
import {Icon, Key as K, EGO} from './const.js';

const {_} = UI;

class ExtensionListPrefs extends UI.Page {
    static {
        T.enrol(this);
    }

    $buildWidgets() {
        let image = x => new Gtk.Image({iconName: x});
        return [[null, [[[_('Enable _tooltip'), _('Show the tooltip for each toolbar button')],
            new UI.Help(({m, k, h}) => [h(_('Extension state illustration')), [
                [_('active'), '', '\u{2713}'],
                [_('inactive')],
                [_('system'), '', '', '*'],
                [_('ignored'), 'dimmed'],
                [_('update'), 'success'],
                [_('outdated'), 'warning'],
                [_('error'), 'error'],
            ].map(([state, style, prefix, suffix]) => [prefix, m('Lorem Ipsum', style), suffix, state]), h(_('Menu shortcuts')), [
                [_('trigger the toolbar button'), k('<alt>1...9')],
            ], h(_('Menu item shortcuts')), [
                [_('toggle extension'), k('space Return'), _('primary/middle click')],
                [_('trigger tail button'),  k('Control_L'), _('secondary click')],
            ]]), new UI.Switch(K.TIP)]]], [[[_('Toolbar')], new Gtk.Label({label: _('Icon')})], [
            [new UI.Check(K.EXT), [_('_Extension'), _('Open extension <a href="%s">website</a> or app').format(EGO)], new UI.App(K.APP)],
            [new UI.Check(K.FLT), [_('_Filter'), _('Show/Hide ignored extensions, as pressing right Shift key')], image(Icon.ALL)],
            [new UI.Check(K.DEL), [_('_Remove'), _('Toggle remove buttons in menu items')], image(Icon.DEL)],
            [new UI.Check(K.URL), [_('_Homepage'), _('Toggle homepage buttons in menu items')], image(Icon.URL)],
            [new UI.Check(K.IGN), [_('_Ignore'), _('Toggle ignore/normal menu, as pressing right Ctrl key')], image(Icon.SHOW)],
        ]]];
    }
}

export default class extends UI.Prefs { $klass = ExtensionListPrefs; }
