// *****************************************************************************
// Copyright (C) 2025 EclipseSource GmbH.
//
// This program and the accompanying materials are made available under the
// terms of the Eclipse Public License v. 2.0 which is available at
// http://www.eclipse.org/legal/epl-2.0.
//
// This Source Code may also be made available under the following Secondary
// Licenses when the conditions for such availability set forth in the Eclipse
// Public License v. 2.0 are satisfied: GNU General Public License, version 2
// with the GNU Classpath Exception which is available at
// https://www.gnu.org/software/classpath/license.html.
//
// SPDX-License-Identifier: EPL-2.0 OR GPL-2.0-only WITH Classpath-exception-2.0
// *****************************************************************************

import { Command, CommandContribution, CommandRegistry, nls } from '@theia/core';
import { TabBarToolbarContribution, TabBarToolbarRegistry } from '@theia/core/lib/browser/shell/tab-bar-toolbar';
import { injectable } from '@theia/core/shared/inversify';
import { AITokenUsageConfigurationWidget } from './token-usage-configuration-widget';

export const RESET_TOKEN_COUNT: Command = {
    id: 'ai-token-usage.reset-token-count',
    label: nls.localize('theia/ai/tokenUsage/resetTokenCount', 'Reset Token Count'),
    iconClass: 'codicon codicon-clear-all'
};

@injectable()
export class TokenUsageToolbarContribution implements TabBarToolbarContribution, CommandContribution {

    registerCommands(commands: CommandRegistry): void {
        commands.registerCommand(RESET_TOKEN_COUNT, {
            execute: () => {
                console.log('Reset token count triggered');
            },
            isEnabled: widget => widget instanceof AITokenUsageConfigurationWidget,
            isVisible: widget => widget instanceof AITokenUsageConfigurationWidget
        });
    }

    registerToolbarItems(registry: TabBarToolbarRegistry): void {
        registry.registerItem({
            id: RESET_TOKEN_COUNT.id,
            command: RESET_TOKEN_COUNT.id,
            tooltip: nls.localize('theia/ai/tokenUsage/resetTokenCountTooltip', 'Reset Token Count')
        });
    }
}
