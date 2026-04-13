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

import { Command, nls } from '@theia/core';
import { codicon } from '@theia/core/lib/browser';
import { TabBarToolbarContribution, TabBarToolbarRegistry } from '@theia/core/lib/browser/shell/tab-bar-toolbar';
import { CommandRegistry } from '@theia/core/lib/common/command';
import { inject, injectable, postConstruct } from '@theia/core/shared/inversify';
import { TokenUsageFrontendService } from '@theia/ai-core/lib/browser/token-usage-frontend-service';
import { AITokenUsageConfigurationWidget } from './token-usage-configuration-widget';

export const RESET_TOKEN_COUNT = Command.toLocalizedCommand({
    id: 'ai-token-usage:reset',
    label: 'Reset Token Count',
    iconClass: codicon('discard'),
    category: 'AI'
}, 'theia/ai/tokenUsage/resetTokenCount');

@injectable()
export class TokenUsageToolbarContribution implements TabBarToolbarContribution {

    @inject(CommandRegistry)
    protected readonly commandRegistry: CommandRegistry;

    @inject(TokenUsageFrontendService)
    protected readonly tokenUsageFrontendService: TokenUsageFrontendService;

    @postConstruct()
    protected init(): void {
        this.commandRegistry.registerCommand(RESET_TOKEN_COUNT, {
            execute: () => this.tokenUsageFrontendService.resetTokenUsages(),
            isEnabled: widget => widget instanceof AITokenUsageConfigurationWidget,
            isVisible: widget => widget instanceof AITokenUsageConfigurationWidget
        });
    }

    registerToolbarItems(registry: TabBarToolbarRegistry): void {
        registry.registerItem({
            id: RESET_TOKEN_COUNT.id,
            command: RESET_TOKEN_COUNT.id,
            tooltip: nls.localize('theia/ai/tokenUsage/resetTokenCount', 'Reset Token Count'),
        });
    }
}
